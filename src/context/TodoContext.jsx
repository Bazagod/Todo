/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react'
import {
  getDb,
  getFirestoreApi,
  initFirebase,
  isFirebaseConfigured,
} from '../firebase/config'
import { loadTasks, saveTasks } from '../utils/storage'

const TodoContext = createContext(null)

export const FILTERS = {
  ALL: 'all',
  COMPLETED: 'completed',
  PENDING: 'pending',
}

function createId() {
  return crypto.randomUUID()
}

function sortByOrder(tasks) {
  return [...tasks].sort((a, b) => a.order - b.order)
}

function todoReducer(state, action) {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: sortByOrder(action.payload) }

    case 'SET_FILTER':
      return { ...state, filter: action.payload }

    case 'SET_SYNC':
      return { ...state, syncStatus: action.payload }

    case 'ADD': {
      const maxOrder = state.tasks.reduce((m, t) => Math.max(m, t.order), -1)
      const task = {
        id: createId(),
        text: action.payload.text.trim(),
        completed: false,
        order: maxOrder + 1,
        createdAt: Date.now(),
      }
      return { ...state, tasks: [...state.tasks, task] }
    }

    case 'UPDATE': {
      const tasks = state.tasks.map((t) =>
        t.id === action.payload.id
          ? { ...t, text: action.payload.text.trim() }
          : t
      )
      return { ...state, tasks }
    }

    case 'TOGGLE': {
      const tasks = state.tasks.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      )
      return { ...state, tasks }
    }

    case 'DELETE':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      }

    case 'REORDER':
      return { ...state, tasks: sortByOrder(action.payload) }

    case 'CLEAR_COMPLETED':
      return {
        ...state,
        tasks: state.tasks.filter((t) => !t.completed),
      }

    default:
      return state
  }
}

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, {
    tasks: loadTasks(),
    filter: FILTERS.ALL,
    syncStatus: isFirebaseConfigured ? 'connecting' : 'local',
  })

  const isRemoteUpdate = useRef(false)
  const firebaseReady = useRef(false)

  useEffect(() => {
    saveTasks(state.tasks)
  }, [state.tasks])

  // Abonnement Firestore une seule fois : si `state.tasks` était dans les deps,
  // chaque toggle/suppression relançait l'effet, le snapshot renvoyait l'ancien
  // nuage et écrasait l'UI (impossible de cocher / supprimer).
  useEffect(() => {
    if (!isFirebaseConfigured) return

    let unsubscribe = () => {}

    initFirebase().then((api) => {
      if (!api) {
        dispatch({ type: 'SET_SYNC', payload: 'local' })
        return
      }

      const db = getDb()
      const { collection, doc, setDoc, getDocs, onSnapshot } =
        getFirestoreApi()
      const col = collection(db, 'todos')

      getDocs(col).then((snapshot) => {
        const local = loadTasks()
        if (snapshot.empty && local.length > 0) {
          Promise.all(local.map((task) => setDoc(doc(col, task.id), task)))
        }
        firebaseReady.current = true
      })

      unsubscribe = onSnapshot(
        col,
        (snapshot) => {
          const remote = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
          isRemoteUpdate.current = true
          dispatch({ type: 'SET_TASKS', payload: remote })
          dispatch({ type: 'SET_SYNC', payload: 'synced' })
        },
        () => dispatch({ type: 'SET_SYNC', payload: 'error' })
      )
    })

    return () => {
      unsubscribe()
      firebaseReady.current = false
    }
  }, [])

  useEffect(() => {
    if (!isFirebaseConfigured || !firebaseReady.current) return
    if (isRemoteUpdate.current) {
      isRemoteUpdate.current = false
      return
    }

    const db = getDb()
    const { collection, doc, setDoc, getDocs, deleteDoc } = getFirestoreApi()
    if (!db) return

    const timer = setTimeout(async () => {
      try {
        dispatch({ type: 'SET_SYNC', payload: 'syncing' })
        const col = collection(db, 'todos')
        const remote = await getDocs(col)
        const localIds = new Set(state.tasks.map((t) => t.id))

        await Promise.all([
          ...state.tasks.map((task) => setDoc(doc(col, task.id), task)),
          ...remote.docs
            .filter((d) => !localIds.has(d.id))
            .map((d) => deleteDoc(d.ref)),
        ])
        dispatch({ type: 'SET_SYNC', payload: 'synced' })
      } catch {
        dispatch({ type: 'SET_SYNC', payload: 'error' })
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [state.tasks])

  const filteredTasks = useMemo(() => {
    const sorted = sortByOrder(state.tasks)
    if (state.filter === FILTERS.COMPLETED) {
      return sorted.filter((t) => t.completed)
    }
    if (state.filter === FILTERS.PENDING) {
      return sorted.filter((t) => !t.completed)
    }
    return sorted
  }, [state.tasks, state.filter])

  const stats = useMemo(
    () => ({
      total: state.tasks.length,
      completed: state.tasks.filter((t) => t.completed).length,
      pending: state.tasks.filter((t) => !t.completed).length,
    }),
    [state.tasks]
  )

  const addTask = useCallback((text) => {
    if (!text.trim()) return
    dispatch({ type: 'ADD', payload: { text } })
  }, [])

  const updateTask = useCallback((id, text) => {
    if (!text.trim()) return
    dispatch({ type: 'UPDATE', payload: { id, text } })
  }, [])

  const toggleTask = useCallback((id) => {
    dispatch({ type: 'TOGGLE', payload: id })
  }, [])

  const deleteTask = useCallback((id) => {
    dispatch({ type: 'DELETE', payload: id })
  }, [])

  const reorderTasks = useCallback((reordered) => {
    dispatch({
      type: 'REORDER',
      payload: reordered.map((task, index) => ({ ...task, order: index })),
    })
  }, [])

  const setFilter = useCallback((filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter })
  }, [])

  const clearCompleted = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' })
  }, [])

  const value = {
    tasks: state.tasks,
    filteredTasks,
    filter: state.filter,
    filters: FILTERS,
    syncStatus: state.syncStatus,
    isFirebaseEnabled: isFirebaseConfigured,
    stats,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    reorderTasks,
    setFilter,
    clearCompleted,
  }

  return (
    <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
  )
}

export function useTodos() {
  const ctx = useContext(TodoContext)
  if (!ctx) {
    throw new Error('useTodos must be used within TodoProvider')
  }
  return ctx
}

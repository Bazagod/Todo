import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import PrimeIcon from './PrimeIcon'
import TodoItem from './TodoItem'

export default function TodoList() {
  const { filteredTasks, tasks, reorderTasks, filter } = useTodos()
  const [dragId, setDragId] = useState(null)
  const [overId, setOverId] = useState(null)

  const handleDragStart = (e, id) => {
    setDragId(id)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', id)
  }

  const handleDragOver = (e, id) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (id !== dragId) setOverId(id)
  }

  const handleDrop = (e, targetId) => {
    e.preventDefault()
    const sourceId = e.dataTransfer.getData('text/plain') || dragId
    if (!sourceId || sourceId === targetId) return

    const fromIndex = tasks.findIndex((t) => t.id === sourceId)
    const toIndex = tasks.findIndex((t) => t.id === targetId)
    if (fromIndex < 0 || toIndex < 0) return

    const next = [...tasks]
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    reorderTasks(next)
    setDragId(null)
    setOverId(null)
  }

  const handleDragEnd = () => {
    setDragId(null)
    setOverId(null)
  }

  const emptyMessage = {
    all: {
      title: 'Rien pour l’instant',
      hint: 'Ajoutez une ligne ci-dessus.',
    },
    pending: {
      title: 'Aucune tâche dans ce filtre',
      hint: 'Changez le filtre ou créez-en une nouvelle.',
    },
    completed: {
      title: 'Aucune tâche terminée',
      hint: 'Cochez une tâche quand elle est faite.',
    },
  }

  const empty = emptyMessage[filter]

  return (
    <div className="w-full min-w-0 animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
      <div className="mb-4 flex justify-end border-b border-slate-200/70 pb-3">
        <span className="inline-block max-w-full rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium tabular-nums text-slate-600">
          <span className="break-words text-balance">{filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''}</span>
        </span>
      </div>

      <ul className="flex min-w-0 flex-col gap-2.5">
        {filteredTasks.length === 0 ? (
          <li className="animate-scale-in rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center sm:px-6 sm:py-14">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
              <PrimeIcon name="inbox" className="text-2xl text-brand-600 leading-none" />
            </div>
            <p className="text-lg font-semibold text-balance break-words text-ink">{empty.title}</p>
            <p className="mx-auto mt-2 max-w-full min-w-0 px-1 text-sm leading-relaxed text-balance break-words text-slate-500 sm:max-w-[18rem]">
              {empty.hint}
            </p>
          </li>
        ) : (
          filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              isDragging={dragId === task.id}
              isDragOver={overId === task.id}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onDragEnd={handleDragEnd}
            />
          ))
        )}
      </ul>
    </div>
  )
}

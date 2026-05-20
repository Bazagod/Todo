import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import PrimeIcon from './PrimeIcon'

export default function TodoItem({
  task,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragOver,
  isDragging,
}) {
  const { toggleTask, updateTask, deleteTask } = useTodos()
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const saveEdit = () => {
    if (editText.trim()) {
      updateTask(task.id, editText)
    } else {
      setEditText(task.text)
    }
    setIsEditing(false)
  }

  const cancelEdit = () => {
    setEditText(task.text)
    setIsEditing(false)
  }

  const rowBase =
    `group/item flex flex-nowrap items-center gap-3 rounded-2xl border bg-white px-3 py-2.5 transition-all duration-200 todo-item-enter sm:gap-x-4 sm:px-4 sm:py-3 ${isDragging ? 'dragging cursor-grabbing' : 'cursor-default border-slate-200 shadow-card hover:border-slate-300 hover:shadow-lg'} ${isDragOver ? 'drag-over' : ''} ${task.completed ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200'}`

  if (isEditing) {
    return (
      <li className="todo-item-enter rounded-2xl border border-slate-200 bg-white p-3 shadow-card sm:p-4">
        <form
          className="flex w-full min-w-0 flex-col gap-2 sm:flex-1 sm:flex-row sm:flex-wrap sm:items-center"
          onSubmit={(e) => {
            e.preventDefault()
            saveEdit()
          }}
        >
          <input
            autoFocus
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && cancelEdit()}
            className="box-border w-full max-w-full min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
          />
          <div className="flex w-full min-w-0 flex-wrap gap-2 sm:w-auto sm:flex-initial">
            <button
              type="submit"
              className="min-h-9 min-w-0 flex-1 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-600 sm:flex-initial"
            >
              Enregistrer
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="min-h-9 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:flex-initial"
            >
              Annuler
            </button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragOver={(e) => onDragOver(e, task.id)}
      onDrop={(e) => onDrop(e, task.id)}
      onDragEnd={onDragEnd}
      className={rowBase}
    >
      <span
        className="flex h-9 w-8 shrink-0 touch-none cursor-grab items-center justify-center text-slate-400 hover:text-slate-600 active:cursor-grabbing"
        aria-hidden="true"
        title="Glisser pour réordonner"
      >
        <PrimeIcon name="bars" className="text-lg leading-none" />
      </span>

      <div className="relative z-10 flex w-10 shrink-0 justify-center">
        <button
          type="button"
          onClick={() => toggleTask(task.id)}
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition active:scale-90 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
            task.completed
              ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
              : 'border-slate-300 bg-white hover:border-brand-600'
          }`}
          aria-label={task.completed ? 'Marquer non terminée' : 'Marquer terminée'}
        >
          {task.completed ? (
            <PrimeIcon name="check" className="animate-check-pop text-[10px]" />
          ) : null}
        </button>
      </div>

      <span
        className={`min-w-0 flex-1 py-0.5 text-[15px] leading-snug break-words sm:py-0 ${
          task.completed ? 'text-slate-400 line-through decoration-slate-300' : 'text-slate-800'
        }`}
      >
        {task.text}
      </span>

      <div className="relative z-10 flex shrink-0 items-center gap-0.5 pl-1 sm:pl-2">
        <button
          type="button"
          onClick={() => {
            setEditText(task.text)
            setIsEditing(true)
          }}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-brand-700"
          aria-label="Modifier"
        >
          <PrimeIcon name="pencil" className="text-sm" />
        </button>
        <button
          type="button"
          onClick={() => deleteTask(task.id)}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
          aria-label="Supprimer"
        >
          <PrimeIcon name="trash" className="text-sm" />
        </button>
      </div>
    </li>
  )
}

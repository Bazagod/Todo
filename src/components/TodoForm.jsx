import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import PrimeIcon from './PrimeIcon'

export default function TodoForm() {
  const { addTask } = useTodos()
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTask(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="w-full min-w-0 animate-fade-in-up">
      <label htmlFor="new-task" className="sr-only">
        Nouvelle tâche
      </label>
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:gap-3">
        <div className="relative min-h-11 min-w-0 flex flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1 left-1 z-10 flex items-center rounded-xl bg-brand-100 px-2.5"
          >
            <PrimeIcon name="plus" className="text-base text-brand-700 leading-none" />
          </div>
          <input
            id="new-task"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Nouvelle tâche…"
            maxLength={2000}
            className="box-border w-full max-w-full min-w-0 rounded-2xl border border-slate-200 bg-white py-3 pl-[2.85rem] pr-3 text-[15px] text-ink shadow-sm ring-brand-500/30 transition placeholder:text-slate-400 focus:border-brand-400 focus:shadow-md focus:ring-2 sm:py-4 sm:pr-4"
            aria-label="Nouvelle tâche"
          />
        </div>
        <button
          type="submit"
          className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-2xl bg-brand-700 px-5 py-3.5 text-[15px] font-semibold text-white shadow-md transition hover:bg-brand-600 active:scale-[0.98] disabled:pointer-events-none disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none sm:w-auto sm:justify-center sm:self-stretch sm:px-7 sm:py-4"
          disabled={!text.trim()}
        >
          <span>Ajouter</span>
          <PrimeIcon name="arrow-right" className="text-sm transition group-hover:translate-x-px" />
        </button>
      </div>
    </form>
  )
}

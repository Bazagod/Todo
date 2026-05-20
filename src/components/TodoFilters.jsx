import { useTodos } from '../context/TodoContext'
import PrimeIcon from './PrimeIcon'

const FILTER_LABELS = {
  all: 'Toutes',
  pending: 'En cours',
  completed: 'Terminées',
}

function TodoFilters() {
  const { filter, filters, setFilter, stats, clearCompleted } = useTodos()

  const items = [
    { key: filters.ALL, count: stats.total },
    { key: filters.PENDING, count: stats.pending },
    { key: filters.COMPLETED, count: stats.completed },
  ]

  return (
    <div
      className="flex w-full min-w-0 flex-col gap-3 animate-fade-in-up sm:gap-4"
      style={{ animationDelay: '0.05s' }}
    >
      {/* Ligne filtres pleine largeur : évite le chevauchement avec "Effacer" */}
      <div className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-100 p-2 shadow-inner">
        <div className="flex max-w-full min-w-0 flex-nowrap gap-2 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
          {items.map(({ key, count }) => {
            const active = filter === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'border border-slate-200 bg-white text-brand-800 shadow-md'
                    : 'border border-transparent text-slate-500 hover:border-slate-200/80 hover:text-slate-800'
                }`}
              >
                <span>{FILTER_LABELS[key]}</span>
                <span
                  className={`inline-flex min-h-[1.375rem] min-w-[1.5rem] items-center justify-center rounded-md px-1.5 py-px text-xs font-bold tabular-nums leading-none ${
                    active ? 'bg-brand-100 text-brand-900' : 'bg-slate-200/90 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {stats.completed > 0 ? (
        <div className="flex w-full min-w-0 justify-end">
          <button
            type="button"
            onClick={clearCompleted}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-slate-500 whitespace-nowrap transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 active:scale-[0.98]"
          >
            <PrimeIcon name="trash" className="shrink-0 text-sm opacity-80" />
            <span className="sm:hidden">Effacer terminées</span>
            <span className="hidden sm:inline">Effacer les terminées</span>
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default TodoFilters

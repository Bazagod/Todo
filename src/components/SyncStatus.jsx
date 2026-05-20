import { useTodos } from '../context/TodoContext'
import PrimeIcon from './PrimeIcon'

const statusConfig = {
  local: {
    label: 'Sauvegarde locale seule',
    badge: 'local',
    border: 'border-slate-200',
    panel: 'bg-slate-50',
    icon: 'desktop',
    iconClass: 'text-slate-600',
    spin: false,
  },
  connecting: {
    label: 'Connexion à Firebase…',
    badge: 'cloud',
    border: 'border-amber-300',
    panel: 'bg-amber-50',
    icon: 'spinner',
    iconClass: 'text-amber-600',
    spin: true,
  },
  syncing: {
    label: 'Synchronisation en cours',
    badge: 'sync',
    border: 'border-brand-300',
    panel: 'bg-brand-50',
    icon: 'sync',
    iconClass: 'text-brand-700',
    spin: true,
  },
  synced: {
    label: 'Cloud à jour avec Firebase',
    badge: 'ok',
    border: 'border-emerald-300',
    panel: 'bg-emerald-50',
    icon: 'check-circle',
    iconClass: 'text-emerald-600',
    spin: false,
  },
  error: {
    label: 'Problème de synchronisation',
    badge: '!',
    border: 'border-rose-300',
    panel: 'bg-rose-50',
    icon: 'exclamation-circle',
    iconClass: 'text-rose-600',
    spin: false,
  },
}

export default function SyncStatus() {
  const { syncStatus, isFirebaseEnabled } = useTodos()
  const cfg = statusConfig[syncStatus] ?? statusConfig.local

  return (
    <div
      className={`animate-fade-in-up w-full max-w-md min-w-0 rounded-2xl border ${cfg.border} ${cfg.panel} px-4 py-3.5 shadow-sm sm:rounded-full sm:px-6 sm:py-3`}
      style={{ animationDelay: '0.2s' }}
    >
      <div className="flex flex-col items-stretch gap-3 text-[13px] text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-4 sm:gap-y-2 sm:text-center">
        <div className="flex min-w-0 items-start gap-2.5 font-medium leading-snug text-slate-700 sm:items-center sm:justify-center sm:text-center">
          <PrimeIcon
            name={cfg.icon}
            spin={cfg.spin}
            className={`mt-0.5 shrink-0 text-base leading-none sm:mt-0 ${cfg.iconClass}`}
          />
          <span className="min-w-0 flex-1 break-words text-balance sm:flex-none">{cfg.label}</span>
        </div>
        <div className="hidden h-4 w-px shrink-0 self-center bg-slate-300 sm:block" aria-hidden="true" />
        <span className="mx-auto inline-flex w-fit max-w-full shrink-0 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 sm:mx-0">
          {cfg.badge}
        </span>
      </div>
      {!isFirebaseEnabled && (
        <div className="mx-auto mt-3 w-full max-w-xl min-w-0 border-t border-slate-200/80 pt-3">
          <p className="flex flex-col gap-2 text-[11px] leading-relaxed text-slate-600 sm:flex-row sm:items-start sm:justify-center sm:gap-3">
            <PrimeIcon name="info-circle" className="mx-auto shrink-0 text-lg text-slate-400 sm:mx-0 sm:mt-0.5" />
            <span className="min-w-0 text-center text-balance break-words sm:text-left">
              Activez Firebase : copiez{' '}
              <code className="inline-block max-w-full overflow-x-auto break-all rounded-md border border-slate-200 bg-white px-1 py-px font-mono align-middle text-[10px] text-slate-700">
                .env.example
              </code>{' '}
              vers{' '}
              <code className="inline-block max-w-full overflow-x-auto break-all rounded-md border border-slate-200 bg-white px-1 py-px font-mono align-middle text-[10px] text-slate-700">
                .env
              </code>
              {' — '}
              <code className="inline-block max-w-full overflow-x-auto break-all rounded-md border border-slate-200 bg-white px-1 py-px font-mono align-middle text-[10px] text-slate-700">
                npm install firebase
              </code>
            </span>
          </p>
        </div>
      )}
    </div>
  )
}

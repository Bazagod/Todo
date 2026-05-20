import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";
import SyncStatus from "./components/SyncStatus";
import { TodoProvider, useTodos } from "./context/TodoContext";

function AppShell({ children }) {
  const { stats } = useTodos();
  const doneRatio =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : null;

  return (
    <div className="relative min-h-screen overflow-x-hidden pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-mist"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[22%] top-[-14%] h-[52vmin] w-[52vmin] rounded-full bg-brand-400/22 blur-[80px] animate-slow-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-[18%] bottom-[0%] h-[42vmin] w-[42vmin] rounded-full bg-slate-400/22 blur-[72px] animate-slow-pulse"
        style={{ animationDelay: "-4s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-brand-600/[0.04]"
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full min-w-0 max-w-xl flex-col px-4 pb-10 pt-8 sm:px-5 sm:pt-14">
        <header className="mx-auto mb-8 w-full min-w-0 max-w-xl text-center animate-fade-in-up">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-[1.65rem]">
            À faire
          </h1>
          {doneRatio !== null && stats.total > 0 && (
            <div className="mx-auto mt-5 w-full max-w-xs min-w-0 px-1">
              <div className="mb-2 flex justify-between text-xs text-slate-500">
                <span>Terminées</span>
                <span className="tabular-nums">{doneRatio}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/90 shadow-inner">
                <div
                  className="h-full rounded-full bg-brand-600 shadow-sm transition-all duration-500 ease-out"
                  style={{ width: `${doneRatio}%` }}
                />
              </div>
            </div>
          )}
        </header>

        <main className="min-h-0 w-full min-w-0 flex-1">
          <div className="relative w-full min-w-0 rounded-[1.65rem] border border-white/90 bg-white/80 shadow-card backdrop-blur-xl animate-fade-in-up [animation-delay:60ms]">
            <div className="w-full min-w-0 rounded-[1.6rem] bg-white p-4 sm:p-7">
              {children}
            </div>
          </div>
        </main>

        <footer className="mt-8 flex w-full min-w-0 justify-center px-1">
          <SyncStatus />
        </footer>
      </div>
    </div>
  );
}

function AppContent() {
  return (
    <AppShell>
      <div className="min-h-0 w-full min-w-0 space-y-6">
        <TodoForm />
        <TodoFilters />
        <TodoList />
      </div>
    </AppShell>
  );
}

export default function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
}

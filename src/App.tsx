import { useGameEngine } from './hooks/useGameEngine';
import { StatsDisplay } from './components/StatsDisplay';
import { ActionMenu } from './components/ActionMenu';
import { GameLog } from './components/GameLog';
import { Header } from './components/Header';

function App() {
  const { gameState, actions } = useGameEngine();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-12">
      <Header time={gameState.time} onReset={actions.resetGame} />

      <main className="container mx-auto max-w-4xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

          {/* Left Column: Stats */}
          <div className="md:sticky md:top-28">
            <StatsDisplay stats={gameState.stats} />
          </div>

          {/* Right Column: Actions & Logs */}
          <div className="flex flex-col gap-8">
            <section>
              <h2 className="text-sm text-slate-400 mb-2 uppercase tracking-widest">Actions</h2>
              <ActionMenu actions={actions} />
            </section>

            <section>
               <GameLog logs={gameState.logs} />
            </section>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;

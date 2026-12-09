import { CanvasProvider, useCanvasDispatch } from './context/CanvasContext';
import Canvas from './components/Canvas';
import { Inspector } from './components/Inspector';
import { TelemetryDock } from './components/TelemetryDock';
import useWorkflowSimulation from './hooks/useWorkflowSimulation';

function App() {
  return (
    <CanvasProvider>
      <div className="min-h-screen bg-[#090A0F] text-white flex flex-col">
        <Toolbar />
        <main className="flex-grow relative overflow-hidden">
          <Canvas />
          <Inspector />
        </main>
        <TelemetryDock />
        <SimulationRunner />
      </div>
    </CanvasProvider>
  );
}

function Toolbar() {
  const dispatch = useCanvasDispatch();
  return (
    <header className="p-4 border-b border-white/10 flex justify-between items-center bg-[#11131C]">
      <h1 className="font-['Instrument_Serif'] text-2xl">AetherFlow</h1>
      <div className="flex gap-2">
        <button onClick={() => dispatch({ type: 'SET_SIMULATION_RUNNING', running: true })} className="px-4 py-2 bg-emerald-900/30 text-emerald-400 rounded">Run Pipeline</button>
        <button onClick={() => dispatch({ type: 'LOAD_PRESET', preset: 'swarm' })} className="px-4 py-2 bg-white/5 rounded">Swarm</button>
      </div>
    </header>
  );
}

function SimulationRunner() {
  useWorkflowSimulation();
  return null;
}

export default App

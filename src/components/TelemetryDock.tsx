import { X } from 'lucide-react';
import { useCanvasState, useCanvasDispatch } from '../context/CanvasContext';

export function TelemetryDock() {
  const { logs } = useCanvasState()!;
  const dispatch = useCanvasDispatch();
  return (
    <div className="absolute bottom-0 left-0 right-0 h-48 bg-[#11131C] border-t border-white/10 p-4 font-['JetBrains_Mono'] text-xs overflow-y-auto">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-white/60">Live Telemetry</h4>
        <button onClick={() => dispatch({ type: 'CLEAR_LOGS' })} className="text-white/40 hover:text-white">Clear</button>
      </div>
      {logs.map(log => (
        <div key={log.id} className="text-white/80 mb-1">
          [{log.timestamp}] <span className="text-white/50">[{log.nodeTitle}]</span> {log.message}
        </div>
      ))}
    </div>
  );
}

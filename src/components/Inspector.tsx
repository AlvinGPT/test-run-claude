import { motion, AnimatePresence } from 'framer-motion';
import { useCanvasState, useCanvasDispatch } from '../context/CanvasContext';

export function Inspector() {
  const state = useCanvasState()!;
  const dispatch = useCanvasDispatch();
  const node = state.nodes.find(n => n.id === state.selectedNodeId);

  if (!node) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        className="absolute right-0 top-0 bottom-0 w-80 bg-[#11131C]/95 border-l border-white/10 p-6 backdrop-blur-sm"
      >
        <h3 className="font-['Instrument_Serif'] text-2xl mb-4">{node.title}</h3>
        <label className="block text-xs text-white/50 mb-1">System Prompt</label>
        <textarea
          value={node.config.prompt}
          onChange={e => dispatch({ type: 'UPDATE_NODE_CONFIG', id: node.id, config: { prompt: e.target.value } })}
          className="w-full h-32 bg-[#090A0F] border border-white/10 p-2 rounded text-sm mb-4"
        />
        <label className="block text-xs text-white/50 mb-1">Temperature</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={node.config.temperature}
          onChange={e => dispatch({ type: 'UPDATE_NODE_CONFIG', id: node.id, config: { temperature: parseFloat(e.target.value) } })}
          className="w-full mb-4"
        />
        <button
          onClick={() => dispatch({ type: 'DELETE_NODE', id: node.id })}
          className="w-full py-2 bg-red-900/20 text-red-400 rounded hover:bg-red-900/40"
        >
          Delete Node
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

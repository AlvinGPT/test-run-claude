import { motion } from 'framer-motion';
import { useCanvasState, useCanvasDispatch } from '../context/CanvasContext';
import { ConnectionFlow } from './ConnectionFlow';

export default function Canvas() {
  const { nodes } = useCanvasState()!;

  return (
    <div className="w-full h-full relative bg-[#090A0F] bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px]">
      <ConnectionFlow />
      {nodes.map((node) => (
        <AgentNode key={node.id} {...node} />
      ))}
    </div>
  );
}

function AgentNode({ id, role, title, position, status }: any) {
  const dispatch = useCanvasDispatch();
  const colors: Record<string, string> = {
    Researcher: 'border-cyan-500',
    Architect: 'border-violet-500',
    Critic: 'border-amber-500',
    Synthesizer: 'border-emerald-500'
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragEnd={(_, info) => dispatch({ type: 'MOVE_NODE', id, position: { x: position.x + info.offset.x, y: position.y + info.offset.y } })}
      initial={position}
      animate={position}
      onClick={() => dispatch({ type: 'SELECT_NODE', id })}
      className={`absolute w-48 h-24 bg-[#11131C]/90 border ${colors[role as keyof typeof colors]} rounded-lg p-3 cursor-grab flex flex-col justify-between`}
    >
      <h3 className="font-['Plus_Jakarta_Sans'] text-xs font-semibold">{title}</h3>
      <div className="flex justify-between items-end">
        <span className={`text-[10px] ${status === 'running' ? 'text-white animate-pulse' : 'text-white/40'}`}>{status}</span>
        <div className="w-2 h-2 rounded-full bg-white/20" />
      </div>
    </motion.div>
  );
}

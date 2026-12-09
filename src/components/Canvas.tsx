import { motion } from 'framer-motion';
import { useCanvasState, useCanvasDispatch } from '../context/CanvasContext';

export default function Canvas() {
  const state = useCanvasState();

  return (
    <div className="w-full h-[80vh] relative bg-[radial-gradient(#ffffff11_1px,transparent_1px)] [background-size:24px_24px]">
      {state?.nodes.map((node: any) => (
        <AgentNode key={node.id} {...node} />
      ))}
    </div>
  );
}

function AgentNode({ id, type, position }: { id: string; type: string; position: { x: number; y: number } }) {
  const dispatch = useCanvasDispatch();
  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragEnd={(_, info) => dispatch({ type: 'MOVE_NODE', id, position: { x: position.x + info.offset.x, y: position.y + info.offset.y } })}
      initial={position}
      className="absolute w-48 h-24 bg-[#1a1c24] border border-white/20 rounded-lg p-4 cursor-grab"
    >
      <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold">{type}</h3>
    </motion.div>
  );
}

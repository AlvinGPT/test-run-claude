import { motion } from 'framer-motion';
import { useCanvasState } from '../context/CanvasContext';

export function ConnectionFlow() {
  const { nodes, connections } = useCanvasState()!;

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      {connections.map(c => {
        const fromNode = nodes.find(n => n.id === c.from);
        const toNode = nodes.find(n => n.id === c.to);
        if (!fromNode || !toNode) return null;

        const x1 = fromNode.position.x + 192;
        const y1 = fromNode.position.y + 48;
        const x2 = toNode.position.x;
        const y2 = toNode.position.y + 48;

        const path = `M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`;

        return (
          <g key={c.id}>
            <motion.path
              d={path}
              fill="none"
              stroke="#64ffda"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
              style={{ pathLength: 1 }}
            />
          </g>
        );
      })}
    </svg>
  );
}

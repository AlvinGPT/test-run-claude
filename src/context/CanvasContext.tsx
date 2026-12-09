import { createContext, useContext, useReducer, ReactNode } from 'react';

// Define Types
type Node = { id: string; type: string; position: { x: number; y: number }; config: any };
type Connection = { id: string; from: string; to: string };
type CanvasState = { nodes: Node[]; connections: Connection[] };
type CanvasAction =
  | { type: 'ADD_NODE'; node: Node }
  | { type: 'MOVE_NODE'; id: string; position: { x: number; y: number } }
  | { type: 'CREATE_CONNECTION'; connection: Connection };

const CanvasContext = createContext<CanvasState | null>(null);
const CanvasDispatchContext = createContext<any>(null);

function canvasReducer(state: CanvasState, action: CanvasAction): CanvasState {
  switch (action.type) {
    case 'ADD_NODE': return { ...state, nodes: [...state.nodes, action.node] };
    case 'MOVE_NODE': return { ...state, nodes: state.nodes.map(n => n.id === action.id ? { ...n, position: action.position } : n) };
    case 'CREATE_CONNECTION': return { ...state, connections: [...state.connections, action.connection] };
    default: return state;
  }
}

export function CanvasProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(canvasReducer, { nodes: [], connections: [] });
  return (
    <CanvasContext.Provider value={state}>
      <CanvasDispatchContext.Provider value={dispatch}>
        {children}
      </CanvasDispatchContext.Provider>
    </CanvasContext.Provider>
  );
}

export const useCanvasState = () => useContext(CanvasContext);
export const useCanvasDispatch = () => useContext(CanvasDispatchContext);

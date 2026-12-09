import { createContext, useContext, useReducer, ReactNode } from 'react';
import { AgentNodeData, Connection, LogEntry, AgentRole } from '../types/workflow';
import { typedDeepResearchSwarm, typedZeroBugRefactorLoop, typedDesignCritiqueEngine } from '../data/typedPresets';

interface CanvasState {
  nodes: AgentNodeData[];
  connections: Connection[];
  selectedNodeId: string | null;
  connectingFrom: string | null;
  logs: LogEntry[];
  isSimulationRunning: boolean;
}

type CanvasAction =
  | { type: 'ADD_NODE'; role: AgentRole; position?: { x: number; y: number } }
  | { type: 'DELETE_NODE'; id: string }
  | { type: 'MOVE_NODE'; id: string; position: { x: number; y: number } }
  | { type: 'SELECT_NODE'; id: string | null }
  | { type: 'UPDATE_NODE_CONFIG'; id: string; config: Partial<AgentNodeData['config']>; title?: string }
  | { type: 'SET_NODE_STATUS'; id: string; status: AgentNodeData['status'] }
  | { type: 'APPEND_NODE_OUTPUT'; id: string; output: string; tokens?: number; latencyMs?: number }
  | { type: 'START_CONNECTING'; nodeId: string }
  | { type: 'COMPLETE_CONNECTION'; targetId: string }
  | { type: 'CANCEL_CONNECTING' }
  | { type: 'DELETE_CONNECTION'; id: string }
  | { type: 'LOAD_PRESET'; preset: 'swarm' | 'refactor' | 'critique' }
  | { type: 'ADD_LOG'; log: Omit<LogEntry, 'id' | 'timestamp'> }
  | { type: 'CLEAR_LOGS' }
  | { type: 'SET_SIMULATION_RUNNING'; running: boolean };

const initialState: CanvasState = {
  nodes: typedDeepResearchSwarm.nodes,
  connections: typedDeepResearchSwarm.connections,
  selectedNodeId: null,
  connectingFrom: null,
  logs: [],
  isSimulationRunning: false,
};

function canvasReducer(state: CanvasState, action: CanvasAction): CanvasState {
  switch (action.type) {
    case 'ADD_NODE': {
      const id = Date.now().toString();
      const role = action.role;
      const title = `${role} Agent`;
      const position = action.position || { x: 200, y: 200 };
      const newNode: AgentNodeData = {
        id,
        role,
        title,
        position,
        status: 'idle',
        config: {
          prompt: `Default prompt for ${role}`,
          model: 'claude-sonnet-4-6',
          temperature: 0.7,
        },
        telemetry: { tokens: 0, latencyMs: 0, output: '' },
      };
      return { ...state, nodes: [...state.nodes, newNode] };
    }
    case 'DELETE_NODE':
      return {
        ...state,
        nodes: state.nodes.filter(n => n.id !== action.id),
        connections: state.connections.filter(c => c.from !== action.id && c.to !== action.id),
        selectedNodeId: state.selectedNodeId === action.id ? null : state.selectedNodeId,
      };
    case 'MOVE_NODE':
      return {
        ...state,
        nodes: state.nodes.map(n => n.id === action.id ? { ...n, position: action.position } : n),
      };
    case 'SELECT_NODE':
      return { ...state, selectedNodeId: action.id };
    case 'UPDATE_NODE_CONFIG':
      return {
        ...state,
        nodes: state.nodes.map(n => n.id === action.id ? {
          ...n,
          title: action.title !== undefined ? action.title : n.title,
          config: { ...n.config, ...action.config }
        } : n),
      };
    case 'SET_NODE_STATUS':
      return {
        ...state,
        nodes: state.nodes.map(n => n.id === action.id ? { ...n, status: action.status } : n),
      };
    case 'APPEND_NODE_OUTPUT':
      return {
        ...state,
        nodes: state.nodes.map(n => n.id === action.id ? {
          ...n,
          telemetry: {
            tokens: (n.telemetry.tokens || 0) + (action.tokens || 15),
            latencyMs: (n.telemetry.latencyMs || 0) + (action.latencyMs || 120),
            output: n.telemetry.output + action.output,
          }
        } : n),
      };
    case 'START_CONNECTING':
      return { ...state, connectingFrom: action.nodeId };
    case 'COMPLETE_CONNECTION': {
      if (!state.connectingFrom || state.connectingFrom === action.targetId) {
        return { ...state, connectingFrom: null };
      }
      const exists = state.connections.some(c => c.from === state.connectingFrom && c.to === action.targetId);
      if (exists) {
        return { ...state, connectingFrom: null };
      }
      const newConn: Connection = {
        id: `c_${Date.now()}`,
        from: state.connectingFrom,
        to: action.targetId,
      };
      return { ...state, connections: [...state.connections, newConn], connectingFrom: null };
    }
    case 'CANCEL_CONNECTING':
      return { ...state, connectingFrom: null };
    case 'DELETE_CONNECTION':
      return { ...state, connections: state.connections.filter(c => c.id !== action.id) };
    case 'LOAD_PRESET': {
      let data = typedDeepResearchSwarm;
      if (action.preset === 'refactor') data = typedZeroBugRefactorLoop;
      if (action.preset === 'critique') data = typedDesignCritiqueEngine;
      return {
        ...state,
        nodes: JSON.parse(JSON.stringify(data.nodes)) as AgentNodeData[],
        connections: JSON.parse(JSON.stringify(data.connections)) as Connection[],
        selectedNodeId: null,
        connectingFrom: null,
        logs: [],
      };
    }
    case 'ADD_LOG': {
      const newLog: LogEntry = {
        id: `log_${Date.now()}_${Math.random()}`,
        timestamp: new Date().toLocaleTimeString(),
        ...action.log,
      };
      return { ...state, logs: [newLog, ...state.logs].slice(0, 100) };
    }
    case 'CLEAR_LOGS':
      return { ...state, logs: [] };
    case 'SET_SIMULATION_RUNNING':
      return { ...state, isSimulationRunning: action.running };
    default:
      return state;
  }
}

const CanvasContext = createContext<CanvasState | null>(null);
const CanvasDispatchContext = createContext<any>(null);

export function CanvasProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(canvasReducer, initialState);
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

export type AgentRole = 'Researcher' | 'Architect' | 'Critic' | 'Synthesizer';

export type NodeStatus = 'idle' | 'running' | 'completed' | 'error';

export interface AgentNodeData {
  id: string;
  role: AgentRole;
  title: string;
  position: { x: number; y: number };
  status: NodeStatus;
  config: {
    prompt: string;
    model: 'claude-sonnet-4-6' | 'claude-opus-4-6' | 'claude-haiku-4-5';
    temperature: number;
  };
  telemetry: {
    tokens: number;
    latencyMs: number;
    output: string;
  };
}

export interface Connection {
  id: string;
  from: string;
  to: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  nodeId: string;
  nodeTitle: string;
  message: string;
  type: 'info' | 'token' | 'complete';
}

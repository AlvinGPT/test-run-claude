import { AgentNodeData, Connection } from '../types/workflow';

export const deepResearchSwarm: { nodes: AgentNodeData[], connections: Connection[] } = {
  nodes: [
    { id: '1', role: 'Researcher', title: 'Research Agent A', position: { x: 100, y: 100 }, status: 'idle', config: { prompt: 'Analyze topic A', model: 'claude-sonnet-4-6', temperature: 0.5 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '2', role: 'Researcher', title: 'Research Agent B', position: { x: 100, y: 300 }, status: 'idle', config: { prompt: 'Analyze topic B', model: 'claude-sonnet-4-6', temperature: 0.5 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '3', role: 'Architect', title: 'Chief Architect', position: { x: 300, y: 200 }, status: 'idle', config: { prompt: 'Synthesize research', model: 'claude-opus-4-6', temperature: 0.2 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '4', role: 'Critic', title: 'Reviewer', position: { x: 500, y: 200 }, status: 'idle', config: { prompt: 'Critique architecture', model: 'claude-sonnet-4-6', temperature: 0.3 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '5', role: 'Synthesizer', title: 'Finalizer', position: { x: 700, y: 200 }, status: 'idle', config: { prompt: 'Final report', model: 'claude-sonnet-4-6', temperature: 0.1 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } }
  ],
  connections: [
    { id: 'c1', from: '1', to: '3' },
    { id: 'c2', from: '2', to: '3' },
    { id: 'c3', from: '3', to: '4' },
    { id: 'c4', from: '4', to: '5' }
  ]
};

export const zeroBugRefactorLoop = {
  nodes: [
    { id: '1', role: 'Architect', title: 'Architect', position: { x: 100, y: 200 }, status: 'idle', config: { prompt: 'Refactor logic', model: 'claude-opus-4-6', temperature: 0.2 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '2', role: 'Critic', title: 'Bug Hunter', position: { x: 300, y: 200 }, status: 'idle', config: { prompt: 'Find bugs', model: 'claude-sonnet-4-6', temperature: 0.5 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '3', role: 'Synthesizer', title: 'Fixer', position: { x: 500, y: 200 }, status: 'idle', config: { prompt: 'Apply fix', model: 'claude-sonnet-4-6', temperature: 0.1 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } }
  ],
  connections: [
    { id: 'c1', from: '1', to: '2' },
    { id: 'c2', from: '2', to: '3' },
    { id: 'c3', from: '3', to: '2' }
  ]
};

export const designCritiqueEngine = {
  nodes: [
    { id: '1', role: 'Researcher', title: 'UX Auditor', position: { x: 100, y: 200 }, status: 'idle', config: { prompt: 'Analyze design', model: 'claude-sonnet-4-6', temperature: 0.5 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '2', role: 'Critic', title: 'Design Critic', position: { x: 300, y: 200 }, status: 'idle', config: { prompt: 'Critique design', model: 'claude-sonnet-4-6', temperature: 0.3 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '3', role: 'Architect', title: 'Lead Designer', position: { x: 500, y: 200 }, status: 'idle', config: { prompt: 'Update design', model: 'claude-opus-4-6', temperature: 0.2 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } },
    { id: '4', role: 'Synthesizer', title: 'Final Polish', position: { x: 700, y: 200 }, status: 'idle', config: { prompt: 'Final polish', model: 'claude-sonnet-4-6', temperature: 0.1 }, telemetry: { tokens: 0, latencyMs: 0, output: '' } }
  ],
  connections: [
    { id: 'c1', from: '1', to: '2' },
    { id: 'c2', from: '2', to: '3' },
    { id: 'c3', from: '3', to: '4' }
  ]
};

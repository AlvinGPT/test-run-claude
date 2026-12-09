import { AgentNodeData, Connection } from '../types/workflow';
import { deepResearchSwarm, zeroBugRefactorLoop, designCritiqueEngine } from '../data/presets';

export const typedDeepResearchSwarm = deepResearchSwarm as { nodes: AgentNodeData[], connections: Connection[] };
export const typedZeroBugRefactorLoop = zeroBugRefactorLoop as { nodes: AgentNodeData[], connections: Connection[] };
export const typedDesignCritiqueEngine = designCritiqueEngine as { nodes: AgentNodeData[], connections: Connection[] };

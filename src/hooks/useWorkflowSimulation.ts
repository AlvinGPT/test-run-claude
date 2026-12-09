import { useEffect } from 'react';
import { useCanvasState, useCanvasDispatch } from '../context/CanvasContext';

export default function useWorkflowSimulation() {
  const { nodes, connections, isSimulationRunning } = useCanvasState()!;
  const dispatch = useCanvasDispatch();

  useEffect(() => {
    if (!isSimulationRunning) return;

    const runSimulation = async () => {
      // Very basic topological wave simulation
      for (const node of nodes) {
        dispatch({ type: 'SET_NODE_STATUS', id: node.id, status: 'running' });
        dispatch({ type: 'ADD_LOG', log: { nodeId: node.id, nodeTitle: node.title, message: 'Generating tokens...', type: 'token' } });
        await new Promise(r => setTimeout(r, 1000));
        dispatch({ type: 'SET_NODE_STATUS', id: node.id, status: 'completed' });
        dispatch({ type: 'ADD_LOG', log: { nodeId: node.id, nodeTitle: node.title, message: 'Completed.', type: 'complete' } });
      }
      dispatch({ type: 'SET_SIMULATION_RUNNING', running: false });
    };

    runSimulation();
  }, [isSimulationRunning, nodes, dispatch]);

  return {};
}

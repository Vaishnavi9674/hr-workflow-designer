import { useWorkflowStore } from '../store/workflowStore';

export function useNodeSelection() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);
  const selectedNode = useWorkflowStore((s) => s.nodes.find((n) => n.id === s.selectedNodeId) ?? null);
  const config = useWorkflowStore((s) => (s.selectedNodeId ? s.nodeConfigs[s.selectedNodeId] : null));

  return {
    selectedNodeId,
    selectedNode,
    selectedConfig: config,
    setSelectedNode,
  };
}


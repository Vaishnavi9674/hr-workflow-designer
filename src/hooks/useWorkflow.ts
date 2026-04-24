import { useMemo } from 'react';
import type { Connection } from 'reactflow';

import { useWorkflowStore } from '../store/workflowStore';
import type { NodeType, WorkflowNode } from '../types/workflow.types';

export function useWorkflow() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const onNodesChange = useWorkflowStore((s) => s.onNodesChange);
  const onEdgesChange = useWorkflowStore((s) => s.onEdgesChange);
  const connect = useWorkflowStore((s) => s.onConnect);
  const addNode = useWorkflowStore((s) => s.addNode);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);

  const nodeById = useMemo(() => {
    const m = new Map<string, WorkflowNode>();
    for (const n of nodes) m.set(n.id, n);
    return m;
  }, [nodes]);

  const onConnect = (c: Connection) => {
    const source = c.source ? nodeById.get(c.source) : undefined;
    const target = c.target ? nodeById.get(c.target) : undefined;
    if (!source || !target) return;

    if (target.data.type === 'start') return;
    if (source.data.type === 'end') return;
    connect(c);
  };

  const canDropType = (type: NodeType) => {
    if (type !== 'start') return true;
    return !nodes.some((n) => n.data.type === 'start');
  };

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNode,
    deleteNode,
    canDropType,
  };
}
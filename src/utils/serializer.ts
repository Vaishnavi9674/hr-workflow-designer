import type { SerializedWorkflow, WorkflowEdge, WorkflowNode } from '../types/workflow.types';

export function serializeWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): SerializedWorkflow {
  return {
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.data.type,
      config: n.data,
    })),
    edges: edges.map((e) => ({ source: e.source, target: e.target })),
  };
}


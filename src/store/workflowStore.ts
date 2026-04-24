import { create } from 'zustand';
import type { Connection, Edge, NodeChange, OnConnect, OnEdgesChange, OnNodesChange, XYPosition } from 'reactflow';
import { addEdge, applyEdgeChanges, applyNodeChanges } from 'reactflow';
import { v4 as uuidv4 } from 'uuid';

import type { NodeData, NodeType, WorkflowEdge, WorkflowNode } from '../types/workflow.types';
import { getDefaultNodeData } from '../utils/nodeRegistry';

export type WorkflowState = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  nodeConfigs: Record<string, NodeData>;
};

export type WorkflowActions = {
  addNode: (type: NodeType, position: XYPosition) => WorkflowNode;
  updateNodeConfig: (id: string, data: NodeData) => void;
  deleteNode: (id: string) => void;
  setSelectedNode: (id: string | null) => void;
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;

  // React Flow adapters
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
};

export type WorkflowStore = WorkflowState & WorkflowActions;

export const useWorkflowStore = create<WorkflowStore>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  nodeConfigs: {},

  addNode: (type, position) => {
    // Prevent multiple start nodes
    if (type === 'start') {
      const existing = get().nodes.find((n) => n.data.type === 'start');
      if (existing) {
        set({ selectedNodeId: existing.id });
        return existing;
      }
    }

    const id = uuidv4();
    const baseData = getDefaultNodeData(type);

    const node: WorkflowNode = {
      id,
      type,
      position,
      data: baseData,
    };

    set((s) => ({
      nodes: [...s.nodes, node],
      nodeConfigs: { ...s.nodeConfigs, [id]: baseData },
      selectedNodeId: id,
    }));

    return node;
  },

  updateNodeConfig: (id, data) => {
    set((s) => ({
      nodeConfigs: { ...s.nodeConfigs, [id]: data },
      nodes: s.nodes.map((n) => (n.id === id ? { ...n, data } : n)),
    }));
  },

  deleteNode: (id) => {
    set((s) => {
      const nodes = s.nodes.filter((n) => n.id !== id);
      const edges = s.edges.filter((e) => e.source !== id && e.target !== id);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [id]: _removed, ...rest } = s.nodeConfigs;
      return {
        nodes,
        edges,
        nodeConfigs: rest,
        selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
      };
    });
  },

  setSelectedNode: (id) => set({ selectedNodeId: id }),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes: NodeChange[]) => {
    set((s) => ({ nodes: applyNodeChanges(changes, s.nodes) }));
  },

  onEdgesChange: (changes) => {
    set((s) => ({ edges: applyEdgeChanges(changes, s.edges) }));
  },

  onConnect: (connection: Connection) => {
    set((s) => {
      if (!connection.source || !connection.target) return s;
      const edge: Edge = {
        id: uuidv4(),
        source: connection.source,
        target: connection.target,
        sourceHandle: connection.sourceHandle ?? null,
        targetHandle: connection.targetHandle ?? null,
        animated: false,
        style: { stroke: '#cbd5e1', strokeWidth: 2 },
      };
      return { edges: addEdge(edge, s.edges) };
    });
  },
}));


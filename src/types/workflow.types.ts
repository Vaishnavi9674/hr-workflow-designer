import type { Edge, Node } from 'reactflow';

export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export type KeyValuePair = { key: string; value: string };

export type StartNodeData = {
  type: 'start';
  title: string;
  metadata: KeyValuePair[];
};

export type TaskNodeData = {
  type: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate?: string; // ISO date
  customFields: KeyValuePair[];
};

export type ApprovalNodeData = {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold?: number; // days
};

export type AutomatedNodeData = {
  type: 'automated';
  title: string;
  actionId?: string;
  params: Record<string, string>;
};

export type EndNodeData = {
  type: 'end';
  message: string;
  summaryFlag: boolean;
};

export type NodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<NodeData>;
export type WorkflowEdge = Edge;

export type Workflow = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
};

export type AutomationDefinition = {
  id: string;
  label: string;
  params: string[];
};

export type SerializedWorkflow = {
  nodes: Array<{ id: string; type: NodeType; config: NodeData }>;
  edges: Array<{ source: string; target: string }>;
};

export type ValidationIssueCode =
  | 'NO_START'
  | 'MULTIPLE_START'
  | 'NO_END'
  | 'START_HAS_INCOMING'
  | 'END_HAS_OUTGOING'
  | 'DISCONNECTED_NODE'
  | 'CYCLE'
  | 'REQUIRED_FIELD_MISSING'
  | 'INVALID_EDGE';

export type ValidationIssue = {
  code: ValidationIssueCode;
  message: string;
  nodeId?: string;
  edgeId?: string;
};

export type ValidationResult = {
  ok: boolean;
  issues: ValidationIssue[];
};

export type SimulationStepStatus = 'success' | 'pending' | 'waiting' | 'error';

export type SimulationStep = {
  step: number;
  nodeId: string;
  label: string;
  status: SimulationStepStatus;
  message: string;
};


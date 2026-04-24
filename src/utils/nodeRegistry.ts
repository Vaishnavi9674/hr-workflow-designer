import type { NodeData, NodeType } from '../types/workflow.types';

export function getDefaultNodeData(type: NodeType): NodeData {
  switch (type) {
    case 'start':
      return { type: 'start', title: 'Start', metadata: [] };
    case 'task':
      return {
        type: 'task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: undefined,
        customFields: [],
      };
    case 'approval':
      return { type: 'approval', title: 'Approval', approverRole: '', autoApproveThreshold: undefined };
    case 'automated':
      return { type: 'automated', title: 'Automation', actionId: undefined, params: {} };
    case 'end':
      return { type: 'end', message: 'Done', summaryFlag: true };
  }
}


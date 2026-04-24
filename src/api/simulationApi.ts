import type { SerializedWorkflow, SimulationStep } from '../types/workflow.types';

export async function simulateWorkflow(workflow: SerializedWorkflow): Promise<SimulationStep[]> {
  await new Promise((r) => setTimeout(r, 600));

  return workflow.nodes.map((n, idx) => ({
    step: idx + 1,
    nodeId: n.id,
    label: labelForStep(n.config),
    status: 'success',
    message: messageForNode(n.type, n.config),
  }));
}

function labelForStep(config: SerializedWorkflow['nodes'][number]['config']): string {
  switch (config.type) {
    case 'start':
    case 'task':
    case 'approval':
    case 'automated':
      return config.title;
    case 'end':
      return 'End';
  }
}

function messageForNode(type: SerializedWorkflow['nodes'][number]['type'], config: SerializedWorkflow['nodes'][number]['config']) {
  switch (type) {
    case 'start':
      return config.type === 'start' ? `Workflow triggered: "${config.title}"` : 'Workflow triggered';
    case 'task':
      return config.type === 'task' ? `Task created: "${config.title}"` : 'Task created';
    case 'approval':
      return config.type === 'approval'
        ? `Approval requested (${config.approverRole || 'role missing'})`
        : 'Approval requested';
    case 'automated':
      return config.type === 'automated'
        ? `Automation executed: ${config.actionId ?? '(no action)'}`
        : 'Automation executed';
    case 'end':
      return config.type === 'end' ? `Workflow completed: "${config.message}"` : 'Workflow completed';
  }
}


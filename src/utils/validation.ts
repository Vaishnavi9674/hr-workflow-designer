import type { ValidationIssue, ValidationResult, WorkflowEdge, WorkflowNode } from '../types/workflow.types';
import { detectCycle, getConnectedComponents } from './graph';

function issue(i: ValidationIssue): ValidationIssue {
  return i;
}

export function validateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationResult {
  const issues: ValidationIssue[] = [];

  const starts = nodes.filter((n) => n.data.type === 'start');
  const ends = nodes.filter((n) => n.data.type === 'end');

  if (starts.length === 0) issues.push(issue({ code: 'NO_START', message: 'Workflow must have exactly 1 Start node.' }));
  if (starts.length > 1) issues.push(issue({ code: 'MULTIPLE_START', message: 'Only one Start node is allowed.' }));
  if (ends.length === 0) issues.push(issue({ code: 'NO_END', message: 'Workflow must have at least 1 End node.' }));

  const incoming = new Map<string, number>();
  const outgoing = new Map<string, number>();
  for (const n of nodes) {
    incoming.set(n.id, 0);
    outgoing.set(n.id, 0);
  }
  for (const e of edges) {
    incoming.set(e.target, (incoming.get(e.target) ?? 0) + 1);
    outgoing.set(e.source, (outgoing.get(e.source) ?? 0) + 1);
  }

  for (const s of starts) {
    if ((incoming.get(s.id) ?? 0) > 0) {
      issues.push(issue({ code: 'START_HAS_INCOMING', nodeId: s.id, message: 'Start node cannot have incoming edges.' }));
    }
  }
  for (const e of ends) {
    if ((outgoing.get(e.id) ?? 0) > 0) {
      issues.push(issue({ code: 'END_HAS_OUTGOING', nodeId: e.id, message: 'End node cannot have outgoing edges.' }));
    }
  }

  // Required fields
  for (const n of nodes) {
    const d = n.data;
    if (d.type === 'task' && !d.title.trim()) {
      issues.push(issue({ code: 'REQUIRED_FIELD_MISSING', nodeId: n.id, message: 'Task title is required.' }));
    }
    if (d.type === 'approval' && !d.approverRole.trim()) {
      issues.push(issue({ code: 'REQUIRED_FIELD_MISSING', nodeId: n.id, message: 'Approval approver role is required.' }));
    }
    if (d.type === 'automated') {
      if (!d.title.trim()) issues.push(issue({ code: 'REQUIRED_FIELD_MISSING', nodeId: n.id, message: 'Automated node title is required.' }));
      if (!d.actionId) issues.push(issue({ code: 'REQUIRED_FIELD_MISSING', nodeId: n.id, message: 'Automated node action is required.' }));
    }
  }

  // Disconnected nodes: everything should be in one component (or at least connected to the main component containing start)
  const comps = getConnectedComponents(nodes, edges);
  if (nodes.length > 0 && comps.length > 1) {
    // Prefer component containing first start if present
    const startId = starts[0]?.id;
    const main = startId ? comps.find((c) => c.includes(startId)) : comps[0];
    for (const c of comps) {
      if (c === main) continue;
      for (const id of c) {
        issues.push(issue({ code: 'DISCONNECTED_NODE', nodeId: id, message: 'Node is disconnected from the main workflow.' }));
      }
    }
  }

  if (detectCycle(nodes, edges)) {
    issues.push(issue({ code: 'CYCLE', message: 'Workflow contains a cycle. Remove circular connections.' }));
  }

  return { ok: issues.length === 0, issues };
}


import type { WorkflowEdge, WorkflowNode } from '../types/workflow.types';

export function buildAdjacency(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  const adj = new Map<string, string[]>();
  for (const n of nodes) adj.set(n.id, []);
  for (const e of edges) {
    if (!adj.has(e.source)) adj.set(e.source, []);
    adj.get(e.source)!.push(e.target);
  }
  return adj;
}

export function detectCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adj = buildAdjacency(nodes, edges);
  const visited = new Set<string>();
  const inStack = new Set<string>();

  const dfs = (id: string): boolean => {
    visited.add(id);
    inStack.add(id);
    for (const nxt of adj.get(id) ?? []) {
      if (!visited.has(nxt) && dfs(nxt)) return true;
      if (inStack.has(nxt)) return true;
    }
    inStack.delete(id);
    return false;
  };

  for (const n of nodes) {
    if (!visited.has(n.id) && dfs(n.id)) return true;
  }
  return false;
}

export function getConnectedComponents(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  const undirected = new Map<string, Set<string>>();
  for (const n of nodes) undirected.set(n.id, new Set());
  for (const e of edges) {
    undirected.get(e.source)?.add(e.target);
    undirected.get(e.target)?.add(e.source);
  }

  const seen = new Set<string>();
  const comps: string[][] = [];

  for (const n of nodes) {
    if (seen.has(n.id)) continue;
    const q = [n.id];
    seen.add(n.id);
    const comp: string[] = [];
    while (q.length) {
      const cur = q.shift()!;
      comp.push(cur);
      for (const nxt of undirected.get(cur) ?? []) {
        if (!seen.has(nxt)) {
          seen.add(nxt);
          q.push(nxt);
        }
      }
    }
    comps.push(comp);
  }
  return comps;
}

export function getExecutionOrder(nodes: WorkflowNode[], edges: WorkflowEdge[], startId: string) {
  // Simple BFS from start node, stable on edges order.
  const adj = buildAdjacency(nodes, edges);
  const visited = new Set<string>();
  const order: string[] = [];
  const q = [startId];
  visited.add(startId);

  while (q.length) {
    const cur = q.shift()!;
    order.push(cur);
    for (const nxt of adj.get(cur) ?? []) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        q.push(nxt);
      }
    }
  }
  return order;
}


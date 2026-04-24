import { useMemo, useState } from 'react';

import { validateWorkflow } from '../../utils/validation';
import { serializeWorkflow } from '../../utils/serializer';
import { simulateWorkflow } from '../../api/simulationApi';
import { useWorkflowStore } from '../../store/workflowStore';
import type { SimulationStep, ValidationIssue } from '../../types/workflow.types';
import { getExecutionOrder } from '../../utils/graph';

export function SimulationPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const [steps, setSteps] = useState<SimulationStep[]>([]);
  const [issues, setIssues] = useState<ValidationIssue[]>([]);
  const [running, setRunning] = useState(false);

  const canRun = nodes.length > 0;

  const run = async () => {
    const res = validateWorkflow(nodes, edges);
    setIssues(res.issues);
    setSteps([]);
    if (!res.ok) return;

    setRunning(true);
    try {
      const serialized = serializeWorkflow(nodes, edges);
      // Optional: reorder by execution order (BFS from start) for a nicer log
      const startId = nodes.find((n) => n.data.type === 'start')?.id;
      if (startId) {
        const order = getExecutionOrder(nodes, edges, startId);
        serialized.nodes.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      }
      const out = await simulateWorkflow(serialized);
      setSteps(out);
    } finally {
      setRunning(false);
    }
  };

  const statusColor = useMemo(() => {
    return (s: SimulationStep['status']) => {
      if (s === 'success') return 'text-emerald-600';
      if (s === 'pending') return 'text-slate-500';
      if (s === 'waiting') return 'text-amber-600';
      return 'text-rose-600';
    };
  }, []);

  return (
    <div className="border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-slate-900">Workflow Simulation</div>
        <div className="text-xs text-slate-500 truncate">
          {issues.length > 0 ? `${issues.length} validation issue(s)` : steps.length > 0 ? `${steps.length} step(s)` : 'Ready'}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={!canRun || running}
          onClick={run}
          className="rounded-md bg-slate-900 text-white text-xs font-medium px-3 py-2 disabled:opacity-40"
        >
          {running ? 'Running…' : 'Test Workflow'}
        </button>
      </div>

      {(issues.length > 0 || steps.length > 0) && (
        <div className="absolute left-4 right-4 bottom-14 bg-white border border-slate-200 rounded-lg shadow-sm p-3 max-h-64 overflow-auto">
          {issues.length > 0 && (
            <div className="mb-3">
              <div className="text-xs font-semibold text-rose-600">Validation</div>
              <ul className="mt-2 text-xs text-slate-700 space-y-1">
                {issues.map((i, idx) => (
                  <li key={idx}>
                    - {i.message}
                    {i.nodeId ? <span className="text-slate-400"> (node {i.nodeId})</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {steps.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-slate-900">Execution log</div>
              <div className="mt-2 flex flex-col gap-2">
                {steps.map((s) => (
                  <div key={s.nodeId} className="flex items-start justify-between gap-3 border border-slate-100 rounded-md p-2">
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">{`Step ${s.step}: ${s.label}`}</div>
                      <div className="text-xs text-slate-500 truncate">{s.message}</div>
                    </div>
                    <div className={`text-xs font-semibold ${statusColor(s.status)}`}>{s.status}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


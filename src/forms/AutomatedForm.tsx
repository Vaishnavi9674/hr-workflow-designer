import { useEffect, useMemo, useState } from 'react';
import type { AutomatedNodeData, AutomationDefinition } from '../types/workflow.types';
import { getAutomations } from '../api/automationApi';

export function AutomatedForm({ value, onChange }: { value: AutomatedNodeData; onChange: (next: AutomatedNodeData) => void }) {
  const [automations, setAutomations] = useState<AutomationDefinition[]>([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  const selected = useMemo(
    () => automations.find((a) => a.id === value.actionId) ?? null,
    [automations, value.actionId]
  );

  const updateAction = (actionId: string) => {
    // IMPORTANT edge case: reset params on action change
    onChange({ ...value, actionId: actionId || undefined, params: {} });
  };

  return (
    <>
      <label className="block text-xs font-medium text-slate-600">Title *</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
      />

      <label className="block text-xs font-medium text-slate-600 mt-3">Action *</label>
      <select
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm bg-white"
        value={value.actionId ?? ''}
        onChange={(e) => updateAction(e.target.value)}
      >
        <option value="">Select action...</option>
        {automations.map((a) => (
          <option key={a.id} value={a.id}>
            {a.label}
          </option>
        ))}
      </select>

      {selected && (
        <div className="mt-3">
          <div className="text-xs font-medium text-slate-700 mb-2">Params</div>
          <div className="flex flex-col gap-2">
            {selected.params.map((p) => (
              <div key={p}>
                <label className="block text-xs text-slate-600">{p}</label>
                <input
                  className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
                  value={value.params[p] ?? ''}
                  onChange={(e) => onChange({ ...value, params: { ...value.params, [p]: e.target.value } })}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}


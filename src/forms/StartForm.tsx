import type { StartNodeData } from '../types/workflow.types';
import { KVListField } from './fields/KVListField';

export function StartForm({ value, onChange }: { value: StartNodeData; onChange: (next: StartNodeData) => void }) {
  return (
    <>
      <label className="block text-xs font-medium text-slate-600">Title</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
      />
      <KVListField label="Metadata" value={value.metadata} onChange={(metadata) => onChange({ ...value, metadata })} />
    </>
  );
}


import type { TaskNodeData } from '../types/workflow.types';
import { KVListField } from './fields/KVListField';

export function TaskForm({ value, onChange }: { value: TaskNodeData; onChange: (next: TaskNodeData) => void }) {
  return (
    <>
      <label className="block text-xs font-medium text-slate-600">Title *</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
      />

      <label className="block text-xs font-medium text-slate-600 mt-3">Description</label>
      <textarea
        className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm"
        rows={3}
        value={value.description}
        onChange={(e) => onChange({ ...value, description: e.target.value })}
      />

      <label className="block text-xs font-medium text-slate-600 mt-3">Assignee</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.assignee}
        onChange={(e) => onChange({ ...value, assignee: e.target.value })}
      />

      <label className="block text-xs font-medium text-slate-600 mt-3">Due Date</label>
      <input
        type="date"
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.dueDate ?? ''}
        onChange={(e) => onChange({ ...value, dueDate: e.target.value || undefined })}
      />

      <KVListField label="Custom fields" value={value.customFields} onChange={(customFields) => onChange({ ...value, customFields })} />
    </>
  );
}


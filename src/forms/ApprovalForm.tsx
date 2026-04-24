import type { ApprovalNodeData } from '../types/workflow.types';

export function ApprovalForm({ value, onChange }: { value: ApprovalNodeData; onChange: (next: ApprovalNodeData) => void }) {
  return (
    <>
      <label className="block text-xs font-medium text-slate-600">Title</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
      />

      <label className="block text-xs font-medium text-slate-600 mt-3">Approver role *</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.approverRole}
        onChange={(e) => onChange({ ...value, approverRole: e.target.value })}
      />

      <label className="block text-xs font-medium text-slate-600 mt-3">Auto-approve threshold (days)</label>
      <input
        type="number"
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.autoApproveThreshold ?? ''}
        onChange={(e) => onChange({ ...value, autoApproveThreshold: e.target.value ? Number(e.target.value) : undefined })}
      />
    </>
  );
}


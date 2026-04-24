import type { EndNodeData } from '../types/workflow.types';

export function EndForm({ value, onChange }: { value: EndNodeData; onChange: (next: EndNodeData) => void }) {
  return (
    <>
      <label className="block text-xs font-medium text-slate-600">Message</label>
      <input
        className="mt-1 w-full h-9 rounded border border-slate-200 px-3 text-sm"
        value={value.message}
        onChange={(e) => onChange({ ...value, message: e.target.value })}
      />

      <label className="mt-3 inline-flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={value.summaryFlag}
          onChange={(e) => onChange({ ...value, summaryFlag: e.target.checked })}
        />
        Show summary on complete
      </label>
    </>
  );
}


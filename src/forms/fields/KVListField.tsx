import type { KeyValuePair } from '../../types/workflow.types';

export function KVListField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: KeyValuePair[];
  onChange: (next: KeyValuePair[]) => void;
}) {
  const add = () => onChange([...value, { key: '', value: '' }]);
  const remove = (idx: number) => onChange(value.filter((_, i) => i !== idx));
  const update = (idx: number, field: 'key' | 'value', nextVal: string) => {
    onChange(value.map((p, i) => (i === idx ? { ...p, [field]: nextVal } : p)));
  };

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-slate-700">{label}</div>
        <button type="button" onClick={add} className="text-xs px-2 py-1 rounded border border-slate-200 hover:bg-slate-50">
          + Add
        </button>
      </div>
      <div className="mt-2 flex flex-col gap-2">
        {value.map((p, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <input
              className="flex-1 h-9 rounded border border-slate-200 px-3 text-sm"
              placeholder="key"
              value={p.key}
              onChange={(e) => update(idx, 'key', e.target.value)}
            />
            <input
              className="flex-1 h-9 rounded border border-slate-200 px-3 text-sm"
              placeholder="value"
              value={p.value}
              onChange={(e) => update(idx, 'value', e.target.value)}
            />
            <button type="button" onClick={() => remove(idx)} className="h-9 w-9 rounded border border-slate-200 hover:bg-slate-50">
              ✕
            </button>
          </div>
        ))}
        {value.length === 0 && <div className="text-xs text-slate-400 italic">No entries</div>}
      </div>
    </div>
  );
}


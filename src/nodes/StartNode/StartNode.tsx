import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';
import type { StartNodeData } from '../../types/workflow.types';

export function StartNode({ data }: NodeProps<StartNodeData>) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm px-4 py-3 w-[220px]">
      <div className="text-[10px] tracking-widest text-slate-400 font-semibold">START</div>
      <div className="text-sm font-semibold text-slate-900 truncate">{data.title}</div>
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !rounded-sm !bg-slate-900 !border-2 !border-white" />
    </div>
  );
}


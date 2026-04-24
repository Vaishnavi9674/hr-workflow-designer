import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';
import type { ApprovalNodeData } from '../../types/workflow.types';

export function ApprovalNode({ data }: NodeProps<ApprovalNodeData>) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm px-4 py-3 w-[220px]">
      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !rounded-sm !bg-slate-900 !border-2 !border-white" />
      <div className="text-[10px] tracking-widest text-slate-400 font-semibold">APPROVAL</div>
      <div className="text-sm font-semibold text-slate-900 truncate">{data.title}</div>
      {data.approverRole && <div className="text-xs text-slate-500 mt-1 truncate">Role: {data.approverRole}</div>}
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !rounded-sm !bg-slate-900 !border-2 !border-white" />
    </div>
  );
}


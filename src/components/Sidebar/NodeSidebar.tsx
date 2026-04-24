import type { NodeType } from '../../types/workflow.types';

const ITEMS: Array<{ type: NodeType; title: string; description: string }> = [
  { type: 'start', title: 'Start', description: 'Workflow entry point' },
  { type: 'task', title: 'Task', description: 'Manual task assigned to a person' },
  { type: 'approval', title: 'Approval', description: 'Requires approval from a role' },
  { type: 'automated', title: 'Automated', description: 'Run an automated action' },
  { type: 'end', title: 'End', description: 'Workflow exit point' },
];

export function NodeSidebar({ canDrag }: { canDrag: (type: NodeType) => boolean }) {
  const onDragStart = (e: React.DragEvent, type: NodeType) => {
    e.dataTransfer.setData('application/hr-workflow-node', type);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col z-10">
      <div className="p-4 border-b border-slate-100">
        <div className="text-[14px] font-bold text-slate-800">Node Palette</div>
        <div className="text-[12px] text-slate-400 mt-1 font-medium">Drag onto canvas</div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1 overflow-y-auto">
        {ITEMS.map((i) => {
          const disabled = !canDrag(i.type);
          return (
            <div
              key={i.type}
              draggable={!disabled}
              onDragStart={(e) => onDragStart(e, i.type)}
              className={[
                'rounded-xl border border-slate-200 bg-white p-3.5 select-none shadow-sm transition-all',
                disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-grab hover:shadow-md hover:border-slate-300 active:cursor-grabbing hover:-translate-y-0.5',
              ].join(' ')}
              title={disabled ? 'Only one Start node allowed' : undefined}
            >
              <div className="text-[14px] font-bold text-slate-800">{i.title}</div>
              <div className="text-[12px] text-slate-500 mt-1 leading-relaxed">{i.description}</div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}


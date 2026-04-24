import type { NodeData } from '../../types/workflow.types';
import { useNodeSelection } from '../../hooks/useNodeSelection';
import { useWorkflowStore } from '../../store/workflowStore';

import { StartForm } from '../../forms/StartForm';
import { TaskForm } from '../../forms/TaskForm';
import { ApprovalForm } from '../../forms/ApprovalForm';
import { AutomatedForm } from '../../forms/AutomatedForm';
import { EndForm } from '../../forms/EndForm';

export function NodeConfigPanel() {
  const { selectedNodeId, selectedConfig } = useNodeSelection();
  const update = useWorkflowStore((s) => s.updateNodeConfig);

  if (!selectedNodeId || !selectedConfig) {
    return (
      <aside className="w-80 border-l border-slate-200 bg-white flex items-center justify-center p-6 text-center">
        <div className="text-[13px] text-slate-500 font-medium">Select a node to configure its properties.</div>
      </aside>
    );
  }

  const onChange = (next: NodeData) => update(selectedNodeId, next);

  return (
    <aside className="w-80 border-l border-slate-200 bg-white">
      <div className="p-4 border-b border-slate-200">
        <div className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase">{selectedConfig.type}</div>
        <div className="text-sm font-semibold">Configuration</div>
      </div>
      <div className="p-4">
        {selectedConfig.type === 'start' && <StartForm value={selectedConfig} onChange={onChange} />}
        {selectedConfig.type === 'task' && <TaskForm value={selectedConfig} onChange={onChange} />}
        {selectedConfig.type === 'approval' && <ApprovalForm value={selectedConfig} onChange={onChange} />}
        {selectedConfig.type === 'automated' && <AutomatedForm value={selectedConfig} onChange={onChange} />}
        {selectedConfig.type === 'end' && <EndForm value={selectedConfig} onChange={onChange} />}
      </div>
      <div className="p-4 border-t border-slate-200 text-xs text-slate-400">ID: {selectedNodeId}</div>
    </aside>
  );
}


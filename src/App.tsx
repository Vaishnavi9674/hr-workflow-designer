import { NodeSidebar } from './components/Sidebar';
import { WorkflowCanvas } from './components/Canvas';
import { NodeConfigPanel } from './components/NodePanel';
import { SimulationPanel } from './components/SimulationPanel';
import { useWorkflow } from './hooks/useWorkflow';

export default function App() {
  const { canDropType } = useWorkflow();

  return (
    <div className="h-full w-full flex flex-col bg-white">
      <header className="h-14 border-b border-slate-200 bg-white flex items-center px-4 justify-between">
        <div className="flex items-center gap-8">
          <div className="text-sm font-semibold whitespace-nowrap">HR Workflow Designer</div>
          
          <div className="flex items-center gap-1 text-[13px] text-slate-600 font-medium">
            <button className="toolbar-btn">
              <span className="material-symbols-outlined text-[18px]">undo</span>
              Undo
            </button>
            <button className="toolbar-btn">
              <span className="material-symbols-outlined text-[18px]">redo</span>
              Redo
            </button>
            
            <button className="toolbar-btn ml-2">
              <span className="material-symbols-outlined text-[18px]">account_tree</span>
              Auto-layout
            </button>
            <button className="toolbar-btn">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Export
            </button>
            <button className="toolbar-btn">
              <span className="material-symbols-outlined text-[18px]">upload</span>
              Import
            </button>
            <button className="toolbar-btn">
              <span className="material-symbols-outlined text-[18px]">delete</span>
              Clear
            </button>
          </div>
        </div>

        <button className="bg-[#1e293b] text-white px-4 py-1.5 rounded-md text-[13px] font-medium flex items-center gap-1.5 hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined text-[18px]">play_arrow</span>
          Simulate
        </button>
      </header>

      <div className="flex-1 min-h-0 flex">
        <NodeSidebar canDrag={canDropType} />
        <div className="flex-1 min-w-0 relative">
          <WorkflowCanvas />
          <div className="absolute left-0 right-0 bottom-0">
            <SimulationPanel />
          </div>
        </div>
        <NodeConfigPanel />
      </div>
    </div>
  );
}
import { useMemo, useRef } from 'react';
import ReactFlow, { Background, BackgroundVariant, Controls, MiniMap } from 'reactflow';
import type { NodeTypes } from 'reactflow';
import 'reactflow/dist/style.css';

import { useWorkflow } from '../../hooks/useWorkflow';
import type { NodeType } from '../../types/workflow.types';
import { StartNode } from '../../nodes/StartNode/StartNode';
import { TaskNode } from '../../nodes/TaskNode/TaskNode';
import { ApprovalNode } from '../../nodes/ApprovalNode/ApprovalNode';
import { AutomatedNode } from '../../nodes/AutomatedNode/AutomatedNode';
import { EndNode } from '../../nodes/EndNode/EndNode';

export function WorkflowCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, setSelectedNode } = useWorkflow();

  const nodeTypes = useMemo<NodeTypes>(
    () => ({
      start: StartNode,
      task: TaskNode,
      approval: ApprovalNode,
      automated: AutomatedNode,
      end: EndNode,
    }),
    []
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('application/hr-workflow-node') as NodeType;
    if (!type) return;

    const bounds = wrapperRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const position = { x: e.clientX - bounds.left, y: e.clientY - bounds.top };
    addNode(type, position);
  };

  return (
    <div ref={wrapperRef} className="flex-1 h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, n) => setSelectedNode(n.id)}
        onPaneClick={() => setSelectedNode(null)}
        onDrop={onDrop}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
        }}
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
      >
        <Background variant={BackgroundVariant.Dots} gap={28} size={1} color="#e5e7eb" />
        <Controls position="bottom-left" showInteractive={false} />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}


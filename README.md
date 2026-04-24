# HR Workflow Designer (Prototype)

Fully functional **frontend-only** prototype of an HR Workflow Designer focused on **architecture**, **strong TypeScript typing**, and **extensibility**.

## Goals

- No backend, no database (mock APIs only)
- Modular and extensible node system
- Typed, dynamic configuration forms
- Workflow validation + serialization + simulation

## Tech

- React (Vite) + TypeScript
- React Flow (canvas)
- Zustand (state)
- uuid (ids)
- dayjs (available; optional usage)

## Run

```bash
npm install
npm run dev
```

## Folder structure (strict)

```
src/
  api/
  components/
    Canvas/
    Sidebar/
    NodePanel/
    SimulationPanel/
  forms/
  hooks/
  nodes/
  store/
  types/
  utils/
```

## Architecture overview

### State (Zustand)
Single store in `src/store/workflowStore.ts` owns:
- `nodes`, `edges`
- `selectedNodeId`
- `nodeConfigs` (map `nodeId -> NodeData`)

Actions are kept generic and UI-agnostic (`addNode`, `updateNodeConfig`, `deleteNode`, etc.), so new node types don’t require store changes.

### Node system design (extensible)
Node “configuration” is a **discriminated union** (`NodeData`) in `src/types/workflow.types.ts`.

Adding a new node type is intended to be low-friction:
- add a new `NodeData` variant
- add a renderer in `src/nodes/<NewNode>/`
- add a form in `src/forms/`
- add default config in `src/utils/nodeRegistry.ts`
- extend validation rules in `src/utils/validation.ts` (if needed)

### Validation
`src/utils/validation.ts` returns structured issues:
- exactly 1 start
- at least 1 end
- no start incoming / end outgoing
- required fields per node type
- disconnected nodes
- cycles (DFS)

### Serialization
`src/utils/serializer.ts` returns:
```json
{ "nodes": [{ "id", "type", "config" }], "edges": [{ "source", "target" }] }
```

### Simulation
`src/components/SimulationPanel/SimulationPanel.tsx`:
1) validates
2) serializes
3) calls mock `simulateWorkflow()` from `src/api/simulationApi.ts`
4) renders an execution log

## Trade-offs / future improvements

- Add explicit edge validation UI feedback (not just prevention)
- Add undo/redo (command stack)
- Auto-layout integration (e.g. dagre/elk)
- Better execution semantics (parallel branches, waiting states)
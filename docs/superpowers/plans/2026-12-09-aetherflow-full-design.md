# AetherFlow Full Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-ready, fully interactive "AetherFlow" application replacing all stubs.

**Architecture:** Custom CanvasContext + useReducer state management. Full component-based architecture using React and Framer Motion.

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React.

**Spec:** Defined in current conversation.

## Global Constraints

- No stubs, no placeholders, no `// TODO`.
- `npm run build` must succeed (exit 0) with zero errors.
- `npx tsc --noEmit` must pass.
- Must follow visual design: Obsidian-slate canvas (`#090A0F`), bioluminescent accents, specified typography.

## Review Focus

1. **Canvas Interaction:** Ensure SVG connections correctly update as nodes are dragged.
2. **State Sync:** Ensure node updates (config, status) reflect instantly in the Inspector.
3. **Simulation:** Topological wave logic must handle circular dependencies and errors gracefully.
4. **Framer Motion Integration:** Ensure animations (pathLength, layoutId) are performant and don't cause layout thrashing.
5. **Responsiveness:** Toolbar and TelemetryDock must adapt to canvas size changes.

---

### Task 1: Type Definitions

**Files:**
- Create: `src/types/workflow.ts`

- [ ] **Step 1: Define `AgentRole`, `NodeStatus`, `AgentNodeData`, `Connection`, `LogEntry`**
- [ ] **Step 2: Commit**

### Task 2: Data Presets

**Files:**
- Create: `src/data/presets.ts`

- [ ] **Step 1: Define 3 complete workflow graphs as prescribed**
- [ ] **Step 2: Commit**

### Task 3: State Management (CanvasContext)

**Files:**
- Modify: `src/context/CanvasContext.tsx`

- [ ] **Step 1: Update `CanvasState` and `reducer` to support all prescribed actions**
- [ ] **Step 2: Initialize with "Deep Research Swarm"**
- [ ] **Step 3: Commit**

### Task 4: UI Components (Inspector, TelemetryDock)

**Files:**
- Create: `src/components/TelemetryDock.tsx`
- Modify: `src/components/Inspector.tsx`

- [ ] **Step 1: Implement fully functional `Inspector` drawer**
- [ ] **Step 2: Implement `TelemetryDock` terminal strip**
- [ ] **Step 3: Commit**

### Task 5: Interactive Canvas & Connections

**Files:**
- Modify: `src/components/AgentNode.tsx`, `src/components/Canvas.tsx`
- Modify: `src/components/ConnectionFlow.tsx`

- [ ] **Step 1: Implement full interactivity in `AgentNode`**
- [ ] **Step 2: Implement smooth SVG `ConnectionFlow` with glow animations**
- [ ] **Step 3: Commit**

### Task 6: Simulation Hook & App Assembly

**Files:**
- Modify: `src/hooks/useWorkflowSimulation.ts`, `src/App.tsx`

- [ ] **Step 1: Implement full topological wave simulation logic**
- [ ] **Step 2: Assemble full UI layout in `App.tsx`**
- [ ] **Step 3: Commit**

### Task 7: Final Build & Push

- [ ] **Step 1: `npx tsc --noEmit`**
- [ ] **Step 2: `npm run build`**
- [ ] **Step 3: Update `README.md`**
- [ ] **Step 4: Commit and Push to `origin main`**

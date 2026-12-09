# AetherFlow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-ready web application "AetherFlow" for composing, triggering, and watching agentic workflows.

**Architecture:** A custom CanvasContext + useReducer architecture provides central state management. The UI utilizes React for components, Framer Motion for complex drag-and-drop and SVG path animations, and Tailwind CSS for styling.

**Tech Stack:** React, Vite, Tailwind CSS, Framer Motion, TypeScript, Google Fonts (Instrument Serif, Plus Jakarta Sans, JetBrains Mono).

**Spec:** Defined in conversation (AetherFlow: Interactive Agentic Canvas & Workflow Studio).

## Global Constraints

- Must have zero TypeScript errors or bundler errors during `npm run build`.
- Must have zero runtime console errors.
- Visuals: Deep obsidian-slate canvas (#090A0F) with hairline borders, bioluminescent accents.
- Typography: Instrument Serif (headlines), Plus Jakarta Sans (UI), JetBrains Mono (telemetry/code).
- Motion: Framer Motion spring-physics for nodes, layoutId for morphing panels, SVG pathLength for connections.
- Git: Well-structured commits on `main`, public GitHub repository created via `gh`.

## Review Focus

1. **Canvas Overflow:** Ensure drag-and-drop behaves correctly when nodes are dragged outside the viewport; expected behavior is to scroll or restrict bounds.
2. **Connection Rendering:** Ensure paths update fluidly when nodes move; SVG path calculation must trigger on drag.
3. **Inspector State:** Ensure the sidebar inspector accurately reflects the currently selected node's data; handle deselection.
4. **Execution Simulation:** Ensure trigger wave animation correctly follows the graph structure and resets; handle token/latency simulation.
5. **Responsiveness:** Ensure the canvas maintains usability across different screen sizes while respecting font/spacing constraints.

---

### Task 1: Project Setup & Scaffolding

**Files:**
- Modify: `package.json`
- Create: `src/main.tsx`, `src/App.tsx`, `src/styles/index.css`
- Configure: `tailwind.config.js`, `vite.config.ts`, `tsconfig.json`

**Interfaces:**
- Produces: Initial project structure, Tailwind/Framer Motion installed, global CSS with font imports.

- [ ] **Step 1: Initialize project with Vite + React + TypeScript**
- [ ] **Step 2: Install dependencies: `framer-motion`, `lucide-react`, `tailwindcss`, `@types/node`**
- [ ] **Step 3: Configure Tailwind CSS and add global styles for Obsidian-slate theme and fonts**
- [ ] **Step 4: Verify `npm run dev` starts**
- [ ] **Step 5: Commit**

### Task 2: Core State Management (CanvasContext)

**Files:**
- Create: `src/context/CanvasContext.tsx`
- Test: `src/context/CanvasContext.test.ts` (conceptual)

**Interfaces:**
- Consumes: Initial setup.
- Produces: `CanvasProvider`, `useCanvasState`, `useCanvasDispatch`. State includes `nodes` (id, type, position, config), `connections` (id, from, to).

- [ ] **Step 1: Create CanvasContext with useReducer to manage node/connection state**
- [ ] **Step 2: Implement actions: `ADD_NODE`, `MOVE_NODE`, `CREATE_CONNECTION`, `UPDATE_NODE`**
- [ ] **Step 3: Create custom hooks `useCanvasState` and `useCanvasDispatch`**
- [ ] **Step 4: Commit**

### Task 3: Canvas & Node Components

**Files:**
- Create: `src/components/Canvas.tsx`, `src/components/AgentNode.tsx`

**Interfaces:**
- Consumes: CanvasContext.
- Produces: Draggable node components, interactive dot-grid canvas.

- [ ] **Step 1: Create Canvas component with dot-grid background**
- [ ] **Step 2: Create AgentNode component using Framer Motion `motion.div` for dragging**
- [ ] **Step 3: Implement node drag-and-drop, updating state in CanvasContext on drag end**
- [ ] **Step 4: Commit**

### Task 4: Connection Flows & Inspector Drawer

**Files:**
- Create: `src/components/ConnectionFlow.tsx`, `src/components/Inspector.tsx`

**Interfaces:**
- Consumes: CanvasContext.
- Produces: Animated SVG cubic-bezier paths, side-panel drawer.

- [ ] **Step 1: Implement SVG connection drawing based on node positions in CanvasContext**
- [ ] **Step 2: Implement animated "liquid light" flow using `motion.path` and `pathLength`**
- [ ] **Step 3: Create Inspector drawer using Framer Motion `layoutId` to display node configuration**
- [ ] **Step 4: Commit**

### Task 5: Workflow Simulation & Finalization

**Files:**
- Create: `src/hooks/useWorkflowSimulation.ts`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: CanvasContext.
- Produces: Simulation triggers, logging display.

- [ ] **Step 1: Implement simulation logic for trigger wave through connected nodes**
- [ ] **Step 2: Integrate simulation into UI, displaying streaming logs**
- [ ] **Step 3: Final verification: run `npm run build`, fix any TS/bundler errors**
- [ ] **Step 4: Run dev server, check console for errors**
- [ ] **Step 5: Final Commit**

### Task 6: GitHub Publication

**Files:**
- N/A

**Interfaces:**
- N/A

- [ ] **Step 1: Initialize git and create `.gitignore`**
- [ ] **Step 2: Create GitHub repository via `gh`**
- [ ] **Step 3: Push changes**

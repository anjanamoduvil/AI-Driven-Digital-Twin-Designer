# AI-Driven Digital Twin Designer

Design IoT topologies in natural language, view them in 3D, and run early logic checks. This starter includes a React + Three.js front-end and an Express stub API for future AI integration.

## Features
- Natural language prompt panel that sketches nodes and links with a lightweight heuristic parser.
- Interactive 3D scene (react-three-fiber) with animated links and orbit controls.
- Validation panel for quick consistency checks (missing nodes, empty links, duplicates).
- Zustand store for shared graph state.
- Express stub endpoint (`/api/parse`) ready to swap with a real LLM-backed service.

## Quickstart
1. Install dependencies: `npm install`
2. Run front-end dev server: `npm run dev`
3. (Optional) Run stub backend: `npm run dev:server` (proxies under `/api`)

Build and preview:
- `npm run build`
- `npm run preview`

Lint and format:
- `npm run lint`
- `npm run format`

## Structure
- `src/` – React app, components, store, utils
- `src/components/Scene3D.tsx` – 3D rendering with react-three-fiber/drei
- `src/utils/nlParser.ts` – heuristic NL → graph stub; replace with LLM calls
- `server/index.ts` – Express stub API that reuses the parser
- `vite.config.ts` – dev server config with `/api` proxy

## Next ideas
- Replace `parseNarrative` with an LLM prompt + schema validation.
- Add constraint/logic engine (e.g., rule-based) for deeper consistency checks.
- Persist and share scenarios; add versioned templates for common IoT patterns.
- Expand 3D visuals (traffic heatmaps, failure simulation, latency overlays).

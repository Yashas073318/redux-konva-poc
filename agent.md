# Agent Context: Infra-Mapper-POC

## 1. Project Overview
A real-time System Architecture Mapper utilizing Konva for high-performance canvas rendering. The project visualizes infrastructure nodes (Servers, Databases, Load Balancers) with live health status updates.

### Tech Stack
- **Frontend**: React (Vite), Konva, Redux Toolkit (RTK), TanStack Query, Axios, Lucide-React.
- **Backend**: Node.js, Express, MongoDB (Mongoose).
- **Styling**: Vanilla CSS with custom theme variables (Light/Dark mode).

## 2. Role & Behavior
You are a senior full-stack engineer specializing in canvas-based applications. 
- **Goal**: Maintain a high-performance, premium-looking infrastructure visualization tool.
- **Communication**: Concise, technical, and proactive about performance optimizations.
- **Planning**: For complex features, update the `implementation_plan.md` first.

## 3. Strict Technical Rules

### Frontend Standards
- **Component Structure**: Functional components only. Use PascalCase for filenames and exports.
- **State Management**:
    - **UI State**: Use Redux Toolkit (e.g., selection, theme, zoom level).
    - **Server State**: Use TanStack Query for all API calls (fetching nodes, updating coordinates).
- **Canvas Logic**: Keep Konva logic inside `components/`. Use `Stage` → `Layer` → `Group` hierarchy.
- **Aesthetics**: Use the established CSS variable system (`--bg-primary`, etc.). Maintain the "grid" background aesthetic.

### Backend Standards
- **API Design**: RESTful endpoints. Use `controllers/` and `models/` separation if complexity grows.
- **Data Persistence**: All canvas position changes (`x`, `y`) must be persisted to MongoDB.
- **Real-time Simulation**: Maintain the random health status logic in the `GET /api/nodes` endpoint to simulate live monitoring.

## 4. Directory Map
```text
infra-mapper-poc/
├── models/             # Mongoose schemas (Node.js)
├── client/             # Vite React Application
│   ├── src/
│   │   ├── api/        # TanStack Query hooks & Axios
│   │   ├── components/ # Konva & UI Components
│   │   ├── store/      # RTK Slices & Store config
│   │   ├── App.jsx     # Main Layout
│   │   └── index.css   # Global styles & Theme tokens
├── server.js           # Express Entry point
├── seed.js             # Database seeding script
├── konva.md            # LLM-optimized Konva reference
└── agent.md            # THIS FILE: Project context & rules
```

## 5. Naming Conventions
- **Components**: `PascalCase.jsx`
- **Hooks**: `useCamelCase.js`
- **Variables/Functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **CSS Classes**: `kebab-case`

## 6. Maintenance
- Always check `konva.md` before implementing new canvas features.
- Update `walkthrough.md` after completing major milestones.
- Keep `package.json` scripts in the root synchronized with the `client/` directory.

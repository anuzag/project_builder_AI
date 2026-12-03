BuildFlow AI (project_builder_AI)

Turn any software idea into a complete, AI-powered engineering blueprint.

BuildFlow AI is a full-stack TypeScript application powered by Google Gemini and InsForge that acts as an interactive AI CTO and System Architect. Describe an application idea in chat, specify any existing subscriptions or request a 100% free-tier stack, and generate a structured blueprint covering system design, interactive architecture graphs, Mermaid ER diagrams, API specifications, folder structures, phased roadmaps, and copy-pasteable AI coding prompts.

Features
Interactive AI Architect Chat (/chat): Conversational planning flow that clarifies your idea and tailors the architecture around your available tools/subscriptions—or optimizes for a 100% free-tier stack.
Comprehensive Blueprint Generation: Produces a structured engineering specification powered by Gemini's JSON schema output, with automatic retry handling and multi-model fallback (gemini-2.5-flash, gemini-3.5-flash, gemini-2.0-flash-lite, gemini-flash-latest).
8-Tab Blueprint Workspace (/blueprint):
Overview: Project summary (complexity, estimated timeline, budget), tech stack breakdown, core features, and folder structure.
System Design: Deep-dive architecture documentation with embedded Mermaid.js flowcharts and sequence diagrams, plus Markdown, PNG, and PDF export.
Database Schema: Visual Mermaid.js Entity-Relationship (erDiagram) rendering alongside Prisma/SQL code blocks.
API Specs: Structured HTTP endpoint specifications (method, path, description).
Architecture: Interactive node-and-edge canvas built with React Flow (@xyflow/react) and Dagre auto-layout, color-coded by layer (frontend, backend, database, auth, payment, cdn, ai, api).
Roadmap: Phased implementation timeline with durations and actionable tasks.
AI Prompts: Step-by-step copy-pasteable prompt pipeline for AI code editors (Cursor, Windsurf, etc.) with progress tracking.
Export: One-click download of the full blueprint as Markdown (.md) or structured JSON (.json).
Authentication & Persistence (/dashboard, /login, /signup): User authentication and project/blueprint persistence backed by InsForge (projects, blueprints, and chat_history tables).
Tech Stack
Frontend (frontend/)
Framework: React 19, TypeScript, Vite
Routing & State: TanStack Router (@tanstack/react-router), Zustand
Styling & UI: Tailwind CSS v3.4, Radix UI / shadcn components, Framer Motion, Lucide Icons
Diagrams & Rendering: React Flow (@xyflow/react), Dagre, Mermaid.js, react-markdown + remark-gfm
Exports & BaaS: html2canvas, jspdf, @insforge/sdk, Axios
Backend (backend/)
Runtime & Server: Node.js, Express 5, TypeScript
AI SDK: @google/genai (Google Gemini API)
Database & Auth SDK: @insforge/sdk
Security & Middleware: helmet, cors, express-rate-limit (100 requests per 15 minutes on /api), dotenv
Project Structure
text
project_builder_AI/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── blueprint.controller.ts   # Blueprint generation handler & concurrency guard
│   │   │   └── chat.controller.ts        # AI architect chat handler
│   │   ├── mcp/
│   │   │   ├── blueprintTools.ts         # InsForge persistence for blueprints
│   │   │   ├── chatTools.ts              # InsForge persistence for chat_history
│   │   │   └── projectTools.ts           # InsForge persistence for projects
│   │   ├── routes/
│   │   │   └── api.ts                    # /api/blueprint/generate & /api/chat
│   │   ├── services/
│   │   │   ├── gemini.service.ts         # Gemini structured schema generation & retry chain
│   │   │   └── insforge.service.ts       # InsForge SDK client
│   │   ├── app.ts                        # Express app, middleware & rate limiting
│   │   └── server.ts                     # Server entry point (default port 3001)
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/                   # Shared layout & UI primitives
│   │   ├── features/
│   │   │   ├── architecture/             # React Flow + Dagre interactive canvas
│   │   │   ├── blueprint/                # Blueprint cards & code viewer
│   │   │   ├── chat/                     # Chat bubbles & input
│   │   │   ├── export/                   # Markdown & JSON export tab
│   │   │   ├── landing/                  # Marketing landing page sections
│   │   │   ├── promptPipeline/           # Step-by-step AI editor prompts
│   │   │   ├── roadmap/                  # Phased roadmap timeline
│   │   │   ├── systemDesign/             # System design & Mermaid/PNG/PDF export
│   │   │   └── workspace/                # Tabbed workspace & overview
│   │   ├── layouts/                      # Sidebar & topbar navigation
│   │   ├── lib/                          # Axios API client, InsForge client & Mermaid sanitizer
│   │   ├── routes/                       # TanStack Router pages
│   │   └── store/                        # Zustand stores (auth, blueprint, chat, ui)
│   ├── package.json
│   └── vite.config.ts
└── AGENTS.md                             # InsForge SDK & MCP development guidelines
Getting Started
Prerequisites
Node.js (v18+ recommended) and npm
A Google Gemini API key (GEMINI_API_KEY)
An InsForge project (INSFORGE_API_BASE_URL and INSFORGE_ANON_KEY) with tables for projects, blueprints, and chat_history
1. Clone the Repository
bash
git clone https://github.com/anuzag/project_builder_AI.git
cd project_builder_AI
2. Configure & Run the Backend
bash
cd backend
npm install

Create a .env file inside backend/:

env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key
INSFORGE_API_BASE_URL=https://your-app.region.insforge.app
INSFORGE_ANON_KEY=your_insforge_anon_key

Start the backend development server:

bash
npm run dev

The API server will run at http://localhost:3001.

3. Configure & Run the Frontend

Open a new terminal in the repository root:

bash
cd frontend
npm install

Create a .env file inside frontend/:

env
VITE_INSFORGE_API_BASE_URL=https://your-app.region.insforge.app
VITE_INSFORGE_ANON_KEY=your_insforge_anon_key

Start the Vite development server:

bash
npm run dev

Note: The frontend API client (frontend/src/lib/api.ts) points to http://localhost:3001/api by default.

API Reference

All endpoints are mounted under /api and rate-limited to 100 requests per 15 minutes per IP.

Method	Endpoint	Body Parameters	Description
POST	/api/chat	{ message, projectId?, history? }	Sends a message to the AI architect and optionally saves chat history to InsForge.
POST	/api/blueprint/generate	{ idea, projectName, userId?, subscriptions? }	Generates a full JSON blueprint via Gemini. Returns 429 if another generation is currently active.
Available Scripts
Backend (backend/)
npm run dev — Start development server with tsx watch
npm run build — Compile TypeScript to dist/
npm start — Run compiled production server (node dist/server.js)
Frontend (frontend/)
npm run dev — Start Vite development server
npm run build — Type-check and build for production
npm run lint — Run ESLint across the frontend
npm run preview — Preview the production build locally

BuildFlow AI (project_builder_AI)

Turn any software idea into a complete, AI-powered engineering blueprint.

BuildFlow AI is a full-stack TypeScript application powered by Google Gemini and InsForge that acts as an interactive AI CTO and System Architect. Describe an application idea in chat, specify any existing subscriptions or request a 100% free-tier stack, and generate a structured blueprint covering system design, interactive architecture graphs, Mermaid ER diagrams, API specifications, folder structures, phased roadmaps, and copy-pasteable AI coding prompts.

IMPORTANT

Key Highlight: BuildFlow AI automatically tailors every blueprint to your budget—either optimizing around your existing paid tools/subscriptions or generating a 100% free-tier architecture when none are provided.

Key Features
Interactive AI Architect Chat (/chat): Conversational planning flow that clarifies your idea and tailors the tech stack around your subscriptions—or designs a 100% free-tier plan.
Structured Blueprint Generation: Powered by Gemini's JSON Schema mode, backed by automatic retry logic and a multi-model fallback chain (gemini-2.5-flash → gemini-3.5-flash → gemini-2.0-flash-lite → gemini-flash-latest) for high uptime.
8-Tab Blueprint Workspace (/blueprint):
Overview: Project summary (complexity, estimated timeline, budget), tech stack, core features, and folder structure.
System Design: Deep-dive architecture docs with rendered Mermaid.js flowcharts & sequence diagrams, plus Markdown, PNG, and PDF export.
Database Schema: Visual Mermaid.js ER diagram (erDiagram) paired with production-ready Prisma / SQL schemas.
API Specs: Complete HTTP endpoint breakdown (method, path, description).
Architecture: Interactive node-and-edge canvas built with React Flow and Dagre auto-layout, color-coded by layer (frontend, backend, database, auth, payment, cdn, ai, api).
Roadmap: Phased implementation timeline with durations and actionable tasks.
AI Prompts: Copy-pasteable, step-by-step prompt pipeline built for AI editors like Cursor and Windsurf, with completion tracking.
Export: One-click download of the entire blueprint as Markdown (.md) or structured JSON (.json).
Authentication & Cloud Persistence (/dashboard, /login, /signup): User accounts and saved projects/blueprints persisted in InsForge (projects, blueprints, and chat_history tables).
Tech Stack
Frontend (frontend/)
Core: React 19, TypeScript, Vite
Routing & State: TanStack Router (@tanstack/react-router), Zustand
UI & Styling: Tailwind CSS v3.4, Radix UI / shadcn, Framer Motion, Lucide Icons
Diagrams & Markdown: React Flow (@xyflow/react), Dagre, Mermaid.js, react-markdown, remark-gfm
Exports & BaaS: html2canvas (PNG), jspdf (PDF), @insforge/sdk, Axios
Backend (backend/)
Runtime & Framework: Node.js, Express 5, TypeScript
AI Engine: @google/genai (Google Gemini API)
Database & Auth SDK: @insforge/sdk
Security & Rate Limiting: helmet, cors, express-rate-limit (100 requests / 15 min per IP on /api), dotenv
Project Structure
text
project_builder_AI/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── blueprint.controller.ts   # Blueprint generation & concurrency lock
│   │   │   └── chat.controller.ts        # AI architect chat & history persistence
│   │   ├── mcp/
│   │   │   ├── blueprintTools.ts         # InsForge CRUD for blueprints
│   │   │   ├── chatTools.ts              # InsForge CRUD for chat_history
│   │   │   └── projectTools.ts           # InsForge CRUD for projects
│   │   ├── routes/
│   │   │   └── api.ts                    # /api/blueprint/generate & /api/chat
│   │   ├── services/
│   │   │   ├── gemini.service.ts         # Gemini structured JSON & fallback chain
│   │   │   └── insforge.service.ts       # InsForge SDK client
│   │   ├── app.ts                        # Express app, Helmet, CORS & rate limiter
│   │   └── server.ts                     # Server entry point (default port 3001)
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/                   # Shared layout & UI primitives
│   │   ├── features/
│   │   │   ├── architecture/             # React Flow + Dagre interactive canvas
│   │   │   ├── blueprint/                # Blueprint cards & code viewer
│   │   │   ├── chat/                     # Chat UI & prompt input
│   │   │   ├── export/                   # Markdown (.md) & JSON (.json) export
│   │   │   ├── landing/                  # Marketing landing page
│   │   │   ├── promptPipeline/           # Step-by-step AI editor prompts
│   │   │   ├── roadmap/                  # Phased roadmap timeline
│   │   │   ├── systemDesign/             # System design & Mermaid/PNG/PDF export
│   │   │   └── workspace/                # 8-tab workspace & overview
│   │   ├── layouts/                      # Sidebar & topbar navigation
│   │   ├── lib/                          # Axios client, InsForge client & Mermaid sanitizer
│   │   ├── routes/                       # TanStack Router pages
│   │   └── store/                        # Zustand stores (auth, blueprint, chat, ui)
│   ├── package.json
│   └── vite.config.ts
└── AGENTS.md                             # InsForge SDK & MCP development guidelines
Getting Started
Prerequisites
Node.js (v18+ recommended) and npm
Google Gemini API key (GEMINI_API_KEY)
InsForge project (INSFORGE_API_BASE_URL and INSFORGE_ANON_KEY) with projects, blueprints, and chat_history tables
1. Clone the Repository
bash
git clone https://github.com/anuzag/project_builder_AI.git
cd project_builder_AI
2. Configure & Run the Backend
bash
cd backend
npm install

Create backend/.env (required):

env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key
INSFORGE_API_BASE_URL=https://your-app.region.insforge.app
INSFORGE_ANON_KEY=your_insforge_anon_key

Start the backend server (runs on http://localhost:3001):

bash
npm run dev
3. Configure & Run the Frontend

Open a new terminal from the repository root:

bash
cd frontend
npm install

Create frontend/.env (required):

env
VITE_INSFORGE_API_BASE_URL=https://your-app.region.insforge.app
VITE_INSFORGE_ANON_KEY=your_insforge_anon_key

Start the Vite dev server:

bash
npm run dev

NOTE

API URL: The frontend Axios client (frontend/src/lib/api.ts) targets http://localhost:3001/api by default, and login is required to use /chat and save blueprints to /dashboard.

API Reference

All routes are mounted under /api and rate-limited to 100 requests per 15 minutes per IP.

Method	Endpoint	Body Parameters	Description
POST	/api/chat	message, projectId?, history?	Sends a message to the AI architect and optionally saves chat_history in InsForge.
POST	/api/blueprint/generate	idea, projectName, userId?, subscriptions?	Generates a structured JSON blueprint via Gemini. Returns 429 if another generation is already in progress.
Available Scripts
Backend (backend/)
npm run dev — Start development server with tsx watch
npm run build — Compile TypeScript to dist/
npm start — Run compiled production server (node dist/server.js)
Frontend (frontend/)
npm run dev — Start Vite development server
npm run build — Type-check (tsc -b) and build for production
npm run lint — Run ESLint across the frontend
npm run preview — Preview the production build locally

# SmartMoveKE — Smart, Trust-First Kenyan Relocation Marketplace

This repository will host the SmartMoveKE codebase (MVP Phase 1) — a trust-first SaaS marketplace for relocation and home services in Kenya. The initial scaffold in this commit includes a backend scaffold (Node + Express + Prisma) and a minimal Next.js frontend placeholder.

This branch: `verbose` (main development branch for this repository)

What’s included in this scaffold
- backend/: Express + TypeScript scaffold, Prisma schema, and example env file
- frontend/: Minimal Next.js (App Router) placeholder
- prisma/schema.prisma: Initial data model aligned to the product spec
- README.md: Intent and quick start notes

Next steps I can take for you (pick one):
1) Run a repo audit and create a prioritized issue board (I will create issues and a milestone) — I need repo permissions.
2) Implement a concrete backend endpoint (phone auth, job create, or STK Push wrapper) and open a PR — tell me which endpoint.
3) Wire up Prisma & Supabase config and add a migration file (requires database credentials or guidance).
4) Build the Move flow UI in frontend and connect to the backend stubs.

How to run locally (quick start)
1. Install dependencies in root: `npm install` (or `pnpm install`)
2. Backend: `cd backend`, copy `.env.example` to `.env`, set DATABASE_URL and keys, then `npm install` and `npm run dev`.
3. Frontend: `cd frontend`, `npm install`, `npm run dev`.

Notes
- This is a scaffold and many integrations (M-Pesa, Africa's Talking, Supabase) are intentionally stubbed or environment-driven.
- I recommend adding a CI workflow, secrets manager, and preview deployments once we implement real endpoints.

If you want me to implement a specific feature next, tell me which one and I’ll start coding it and open a PR on branch `verbose`.

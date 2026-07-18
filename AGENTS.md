# Agent Directives: Gateways 2026 Website

## Global Architecture
This is a monorepo-style project containing a `frontend` and `backend` directory.

### Commands
- Run frontend: `cd frontend && pnpm run dev`
- Run backend: `cd backend && pnpm run dev`

### Agent Roles
- Maintain clear boundaries between frontend and backend.
- Check `frontend/AGENTS.md` for specific rules regarding the Next.js/React frontend.
- Check `backend/AGENTS.md` for specific rules regarding the Node.js/Express backend.
- Always use `pnpm` for package management.

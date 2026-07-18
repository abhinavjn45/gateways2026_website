# Backend Agent Directives

## Architecture Rules
- Framework: Node.js with Express
- Language: TypeScript
- Package Manager: `pnpm`

## Guidelines
- Use RESTful API design principles.
- Use `cors` to allow requests from the frontend.
- Separate concerns: keep routes, controllers, and services in their respective modules.
- Use `jest` for testing.
- Entry point is `src/index.ts`.
- Make sure to define proper TypeScript interfaces for requests and responses.

## Database & ORM
- ORM: Prisma (v7+)
- Database: MySQL
- Do not instantiate multiple `PrismaClient` instances. Always import `prisma` from `src/utils/db.ts`.
- Prisma configurations are decoupled via `.env` environments (`.local`, `.preprod`, `.production`).

## Local Setup
- To bootstrap the local database, run: `pnpm run setup` in the backend directory. This executes a cross-platform Node.js script (`scripts/setup.js`).

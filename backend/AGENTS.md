# Backend Agent Directives

## Architecture Rules
- Framework: Node.js with Express
- Language: TypeScript
- Package Manager: `pnpm`

## Guidelines
- Use RESTful API design principles.
- Use `cors` to allow requests from the frontend.
- Separate concerns: keep routes, controllers, and services in their respective modules if the app grows.
- Use `jest` for testing.
- Entry point is `src/index.ts`.
- Make sure to define proper TypeScript interfaces for requests and responses.

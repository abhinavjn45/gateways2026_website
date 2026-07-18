# Gateways 2026 Website

Welcome to the official repository for the Gateways 2026 Website. This project is structured as a monorepo containing a modern, decoupled web application.

## 🏗 Architecture

The project is divided into two primary environments:

- **Frontend (`/frontend`)**: Built with **Next.js (App Router)**, **React**, **TailwindCSS**, and **TypeScript**. 
- **Backend (`/backend`)**: Built with **Node.js**, **Express**, and **TypeScript**. It exposes a RESTful API.

Both environments have their respective `AGENTS.md` which enforce specific structural guidelines and constraints for AI-assisted development.

### Directory Structure
```
gateways2026_website/
├── frontend/             # Next.js Application
│   ├── app/              # Next.js App Router 
│   ├── components/       # Reusable React components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API integration
│   ├── store/            # Global state management
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Helper functions
│
├── backend/              # Node.js/Express Server
│   └── src/
│       ├── controllers/  # Request handlers
│       ├── middlewares/  # Express middlewares
│       ├── models/       # Database schemas
│       ├── routes/       # API routes
│       ├── services/     # Business logic
│       ├── types/        # TypeScript type definitions
│       └── utils/        # Helper functions
│
└── AGENTS.md             # High-level AI Agent rules
```

## 🚀 Getting Started

We recommend using [`pnpm`](https://pnpm.io/) for managing dependencies in this project.

### 1. Installation

Install all dependencies for both the frontend and backend:
```bash
cd frontend && pnpm install
cd ../backend && pnpm install
```

### 2. Database Setup

The backend utilizes Prisma ORM configured for multiple environments (Local, Preprod, Production) with MySQL.

To quickly sync your local database, ensure MySQL is running locally and run our cross-platform setup script:
```bash
cd backend
pnpm run setup
```
*Note: Make sure to review the credentials in `backend/.env.local` if you encounter any connection issues.*

### 3. Running Locally

You will need two terminal tabs to run both services simultaneously.

**Start the Backend:**
```bash
cd backend
pnpm run dev
```
*The backend will run by default on `http://localhost:3001`.*

**Start the Frontend:**
```bash
cd frontend
pnpm run dev
```
*The frontend will run by default on `http://localhost:3000`.*

## 🛠 Building for Production

This repository is set up with continuous deployment (CD) workflows. To manually build the project for production:

```bash
# Build Frontend
cd frontend
pnpm run build

# Build Backend
cd backend
pnpm run build
```

## 🤖 AI Guidelines

For autonomous AI contributors (like Cursor, GitHub Copilot, or specialized agents), please refer to:
- `AGENTS.md` (Root)
- `frontend/AGENTS.md`
- `backend/AGENTS.md`

These files dictate the architecture and rules to be followed when developing features.

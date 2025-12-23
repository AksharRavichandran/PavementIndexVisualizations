# Pavement Index Visualizations (Pavement Predictor)

A TypeScript full‑stack app for visualizing and predicting pavement condition. The project uses an Express server with a Vite + React client, sharing types/utilities where helpful.

## Tech Stack

- Express + TypeScript (API/server)
- Vite + React + TypeScript (client)
- Tailwind CSS v4
- Drizzle (configured; optional for persistence)

## Project Structure

- `server/`: Express server, routes, and Vite dev integration
- `client/`: React app (served by the server in dev and prod)
- `shared/`: Shared types/utilities
- `script/`: Build scripts
- `attached_assets/`: Notebooks and generated assets
- `vite.config.ts`, `postcss.config.js`, `tsconfig.json`: Tooling configs

## Getting Started

Prerequisites:
- Node.js 18+ (recommended LTS)

Install dependencies:

```bash
npm ci
```

Development (single process: API + client on the same port):

```bash
npm run dev
```

- Serves API and client on `http://localhost:5001` by default.
- Set `PORT` to change the port (e.g., `PORT=5002 npm run dev`).

Client‑only development (optional):

```bash
npm run dev:client
```

Build and run in production:

```bash
npm run build
npm start
```

## Scripts

- `npm run dev`: Start Express in development with Vite integrated
- `npm run dev:client`: Start Vite dev server for the client only
- `npm run build`: Build server and client
- `npm start`: Run the built server in production mode
- `npm run check`: Type‑check the project

## Replit

- Press Run in Replit. It uses `run = npm run dev` to start the full‑stack server.
- `.replit` is set to `nodejs-18` and maps port `5001` (primary) and `5000` (secondary).
- Workflows were removed to avoid starting the client separately (prevents port conflicts).

Troubleshooting:
- If the console shows `EADDRINUSE :5001`, stop any other Replit process using port 5001 and press Run again.
- If you only want the client dev server, run `npm run dev:client` manually (it uses Vite directly).

## Notes

- Default port is `5000` (override with `PORT`).
- Vite 5 + React plugin support Node 18 here.
- Drizzle is optional; configure env and a database before enabling persistence.

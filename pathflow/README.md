# Project Overview

This repository is split into two logical areas for deployment and maintenance:

- `frontend/` — Vite + React client (existing app moved here).
- `backend/` — future API surface; currently scaffolded with an ASGI entrypoint.

## Frontend

All previous frontend files live under `frontend/`. From inside that folder you can run the existing npm scripts (e.g., `npm run dev`, `npm run lint`, `npm run build`). See `frontend/README.md` for the original framework notes.

## Backend

The backend is structured for FastAPI/ASGI-style services:

- `backend/main.py` — minimal Uvicorn entrypoint.
- `backend/app/routes/` — place API route modules here.
- `backend/app/services/` — place integrations and business logic here.

Replace the placeholder ASGI app in `backend/app/__init__.py` with your framework of choice and wire routers accordingly.
안녕

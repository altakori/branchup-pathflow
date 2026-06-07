# Repository Guidelines

## Project Structure & Module Organization
- Frontend lives in `frontend/` (Vite + React + TypeScript). Entry point: `frontend/src/main.tsx`; root layout/routes: `frontend/src/App.tsx`.
- Reusable UI lives under `frontend/src/components/`; pages under `frontend/src/pages/`; shared logic in `frontend/src/hooks/` and `frontend/src/utils/`; data/constants/types in `frontend/src/data/`, `frontend/src/constants.ts`, and `frontend/src/types.ts`. Assets go in `frontend/src/assets/` or `frontend/public/`.
- Styles are in `frontend/src/styles/global.css`, `frontend/src/styles/component.css`, and `frontend/src/styles/page.css`. Build artifacts output to `frontend/dist/`.
- Tooling configs sit in `frontend/` (`vite.config.ts`, `tailwind.config.js`, `eslint.config.js`, `tsconfig*.json`).
- Backend scaffold lives in `backend/`: entrypoint `backend/main.py` (runs Uvicorn), placeholder ASGI app in `backend/app/__init__.py`, API routers under `backend/app/routes/`, and services/business logic in `backend/app/services/`.

## Style
STRICT RULES for Styling:
1. JSX must use semantic, unique class names (e.g., `lesson-wrapper`, `nav-footer`).
2. Do not use Tailwind utility classes directly in JSX `className`.
3. Define all classes in CSS to mirror the intended Tailwind look; keep styles responsive and clean.

## Build, Test, and Development Commands
- From `frontend/`: `npm install`, `npm run dev`, `npm run lint`, `npm run build`, `npm run preview`. Run lint/build before opening a PR.
- Backend entry (placeholder): `python backend/main.py` (requires `uvicorn`). Place routes/services per folder contracts above.

## Coding Style & Naming Conventions
- Strict TypeScript is enabled; type props and state, and reuse shared shapes from `frontend/src/types.ts` where possible. Favor named exports and stable relative import paths.
- Components use PascalCase (`FeatureCard.tsx`), hooks start with `use` in `frontend/src/hooks/`, helpers use camelCase (`formatDate`). Keep components small and pure; lift side effects into hooks.
- Styling follows Tailwind + plain CSS; prefer shared styles in `frontend/src/styles/*.css` over ad-hoc inline styles. Use `clsx` for conditional class composition.

## Testing Guidelines
- No automated test suite is present yet. When adding tests, colocate them near the feature (`Component.test.tsx`) and cover rendering states, interactions, and routing behaviors. Maintain data mocks under `frontend/src/data/` or local fixtures.
- Until a test harness is added, validate changes via `npm run dev`/`npm run preview`, checking console output and network activity for regressions.

## Commit & Pull Request Guidelines
- Recent history favors short, imperative summaries (e.g., `add onboarding flow`, `fix loading state`). Keep the subject under ~72 characters and reference issues when available.
- For PRs, include what changed and why, testing done (commands run), screenshots or GIFs for UI updates, and any config/env impacts. Ensure `npm run lint` and `npm run build` pass before requesting review.

# BranchUp Learning Path Prototype

BranchUp is an experimental project that recreates a Duolingo-style mobile learning flow with Next.js 16. Users can follow the foundational learning path or tap the “Create Branch” button to open a new research course, then earn XP by completing modal quizzes. The interface is designed for a mobile viewport up to 420px wide.

## Key Features
- **Learning status top bar**: `components/top-bar.tsx` keeps streak and XP chips plus an avatar slot in a fixed header so learning progress is immediately visible.
- **Main learning path**: `components/lesson-path.tsx` renders base nodes and research branches with `forming → open → closing` state transitions, automatic scrolling, and spring animations.
- **Branch creation flow**: The home screen’s `Create Branch` button creates a research-branch node, introduces the new course in `components/ui/branch-intro-modal.tsx`, and lets users open or close it with a floating toggle button.
- **Mobile bottom navigation + AI question bubble**: `components/bottom-nav.tsx` switches between three tabs and toggles an AI question bubble through a lightbulb button, including accessibility attributes.
- **Lesson modal quiz**: `components/lesson-modal.tsx` samples five questions from the question bank, shuffles the answer order, automatically grades sentence assembly, reveals answers, shows progress, and awards 50 XP per question (250 XP total).
- **UI utilities and theme**: `app/globals.css`, `components/theme-provider.tsx`, and `lib/utils.ts` provide consistent styling through Tailwind theme tokens, a perspective-grid background, and the `cn` utility.

## Screen Flow & Usage
1. **Start the development server** → Open `http://localhost:3100` in a browser to see the mobile-first layout.
2. **Create a branch** → Tap the `Create Branch` button at the bottom center of the home screen to draw a research branch and open the new-course introduction modal. After closing the modal, use the floating toggle beside the learning path to collapse or expand the branch.
3. **Choose a lesson** → Click an unlocked node to open the lesson modal.
4. **Answer questions**
   - *Sentence assembly (`build-sentence`)*: Tap tiles to complete the sequence; correctness is graded automatically. If the answer is wrong, the correct order is shown.
   - *Translation (`translate`)*: Choose the Japanese answer for a Korean prompt.
   - *Meaning selection (`select`)*: Choose the Korean meaning of a Japanese expression.
5. **Continue** → After all questions are complete, XP is added and the modal closes.

## Project Structure
```
branchup/
├── app/                 # App Router entry points (layout, pages, global styles)
├── components/
│   ├── bottom-nav.tsx   # Mobile bottom navigation
│   ├── lesson-*.tsx     # Learning path and lesson modal components
│   ├── top-bar.tsx      # Streak / XP display
│   └── ui/              # Shared UI components based on shadcn/ui
├── hooks/               # Client hooks such as `useIsMobile` and `useToast`
├── lib/                 # Shared utilities (`cn`)
├── public/              # Placeholder image assets
├── styles/              # (Reserved) global style samples
└── dummy-windows-demo/  # Standalone React demo app (supporting material)
```

## Getting Started
### Requirements
- Node.js ≥ 18.18 (20.x recommended)
- One of these package managers: npm, pnpm, or yarn

### Installation
```bash
# npm example
npm install

# If you prefer pnpm
pnpm install
```

### Start the Development Server
```bash
npm run dev
```
- The default port is `3100`.
- For the most natural mobile layout, set the browser developer tools viewport to 390–420px.

### Production Build/Run
```bash
npm run build   # Generate the optimized static output and server bundle
npm run start   # Run the build output (port 3100)
npm run preview # Review the result on port 3100 after build
```

### Public Snapshot Scope

This repository contains only the BranchUp frontend prototype; it does not include the API server that handles progress and lesson completion. The screens and local quiz flow are runnable, but without a server, the UI displays an error notice when loading progress or synchronizing lesson completion.

If you have prepared the API separately, set its base URL in `.env.local` through `NEXT_PUBLIC_BACKEND_URL`. If it is not set, the frontend uses `http://localhost:3000`.

`package.json` still contains a lint script, but the ESLint package is not included in the public snapshot. The verified command is `npm run build`.

## Core Components
- `app/page.tsx`: Home-screen container. Manages the branch-creation trigger and lesson-selection state.
- `components/lesson-path.tsx`: Combines base lesson and research-branch nodes, and controls the toggle button and introduction modal.
- `components/lesson-modal.tsx`: Samples five questions from the question bank and grades them automatically. For `build-sentence`, it evaluates immediately when the selected tile count reaches the correct answer length.
- `components/ui/branch-intro-modal.tsx`: Modal introducing a new course. It appears automatically when a branch opens.
- `components/bottom-nav.tsx`: Manages bottom navigation and the AI-question lightbulb button, including the selected-tab state and accessibility attributes.
- `hooks/use-mobile.ts`: Determines in real time whether the viewport is less than 768px wide, enabling responsive mobile UI.
- `hooks/use-toast.ts`: Centralizes open/close state while maintaining a single toast queue.
- `components/ui/*`: Components imported from shadcn/ui that maintain styling consistency with the Tailwind theme in `app/globals.css`.

## Styling & Theme
- Uses a custom theme based on Tailwind CSS 4.1, with color, radius, and animation tokens defined in `app/globals.css`.
- Uses `tw-animate-css` and custom keyframes with the `kf-` prefix for branch-entry animations and line-glow effects.
- Next Themes (`components/theme-provider.tsx`) can be used to extend dark-mode support.

## Extension Points
- **Add lessons/branches**: Add nodes to the `baseLessons` and `branchLessons` arrays in `components/lesson-path.tsx`, and assign the appropriate `status`/`variant`.
- **Expand the question bank**: Add entries to `QUESTION_BANK` in `components/lesson-modal.tsx` to include them in random selection. Do not omit the `type`, `tiles`/`options`, or `correct` fields.
- **Connect XP/streak logic**: Load server progress in `app/page.tsx` and synchronize completed lessons through the `/lessons/complete` endpoint.
- **Use toasts/notifications**: Use `hooks/use-toast.ts` and `components/ui/toaster.tsx` to display learning rewards and other notices.

## Additional Material: dummy-windows-demo
The `dummy-windows-demo/` folder contains a separate demo app written in React + TypeScript. It runs independently and demonstrates multi-screen navigation with dummy data.

```bash
cd dummy-windows-demo
npm install
npm start
```

---
If you have questions or improvement ideas, please open an issue. We hope you enjoy experimenting with learning paths!

# Telegram Mini App — Workout Tracker Development Plan

## Context

The existing project is a Telegram Mini App template (React + TypeScript + Vite) with demo pages for init data, theme params, launch params, and TON Connect. It is deployed to GitHub Pages and uses `@tma.js/sdk-react`, `@telegram-apps/telegram-ui`, and `react-router-dom`. The goal is to transform this template into a full-featured workout tracking Telegram Mini App.

## Decisions Made

| Decision | Value |
|---|---|
| Backend/storage | External REST API (mock for dev, real API later) |
| TON Connect | Removed from project |
| Scope | Full-featured |
| Exercise data | Built-in exercise database |
| Authentication | Telegram ID only (from init data) |
| Charts/statistics | Recharts |
| API hosting | Mock API for dev, real API later |
| Deployment | GitHub Pages (current) |
| Key features | Workout CRUD, Set/rep tracking, Workout history & filtering, Progress charts & statistics, Workout templates/plans |

## Data Model

### User
- `telegramId` (string) — unique Telegram user ID from init data
- `firstName`, `lastName`, `username` — from Telegram init data

### Workout
- `id` (string) — UUID
- `userId` (string) — references User
- `date` (ISO string) — workout date
- `duration` (number) — minutes
- `notes` (string) — optional
- `exercises` (WorkoutExercise[]) — list of exercises in this workout

### Exercise (built-in catalog)
- `id` (string) — UUID
- `name` (string) — e.g., "Bench Press", "Squat"
- `muscleGroup` (string) — e.g., "chest", "legs", "back"
- `equipment` (string) — e.g., "barbell", "dumbbell", "bodyweight"

### WorkoutExercise
- `exerciseId` (string) — references Exercise catalog
- `sets` (Set[]) — list of sets performed

### Set
- `id` (string) — UUID
- `reps` (number)
- `weight` (number, kg)
- `duration` (number, seconds — for time-based exercises)
- `restTime` (number, seconds)

### WorkoutTemplate
- `id` (string) — UUID
- `name` (string) — e.g., "Push Day", "Leg Day"
- `exercises` (TemplateExercise[]) — ordered list

### TemplateExercise
- `exerciseId` (string)
- `sets` (number) — target number of sets
- `reps` (number) — target reps
- `restTime` (number) — target rest between sets

## Architecture

```
frontend/ (this project, GitHub Pages)
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Route-level page components
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API client (axios)
│   ├── types/          # TypeScript interfaces
│   ├── utils/          # Helpers and formatters
│   ├── data/           # Built-in exercise database (JSON)
│   ├── navigation/     # Route definitions
│   └── ...
backend/ (separate project, mock for dev)
├── mock-api/           # JSON Server or similar for dev
└── api/                # Real API (later)
```

## Tasks

### Phase 1: Project Restructuring ✅ Completed

1. **Remove TON Connect** ✅
    - Remove `@tonconnect/ui-react` from dependencies ✅
    - Remove `TonConnectUIProvider` from `Root.tsx` ✅
    - Remove `TONConnectPage` and its route ✅
    - Remove `tonconnect-manifest.json` from `public/` ✅
    - Remove TON Connect icon from `IndexPage` ✅
    - Remove TON Connect SVG from `src/pages/IndexPage/ton.svg` ✅
    - Update `routes.tsx` to remove TON Connect route ✅

2. **Add new dependencies** ✅
    - `recharts` — for charts and statistics ✅
    - `uuid` — for generating IDs (or use `crypto.randomUUID`) ✅
    - `json-server` — for mock API during development ✅

3. **Update project config** ✅
    - Update `package.json` name and description ✅
    - Update `vite.config.ts` base path if needed ✅
    - Update `tsconfig.json` paths if new aliases are needed ✅
    - Update `index.html` title and meta tags ✅

4. **Set up mock API** ✅
    - Create `mock-api/` directory with `db.json` containing initial data structure ✅
    - Add `json-server` script to `package.json` ✅
    - Configure CORS proxy or proxy setup for dev server ✅

### Phase 2: Core Infrastructure ✅ Completed

5. **Create type definitions** ✅
    - `src/types/workout.ts` — Workout, WorkoutExercise, Set, Exercise, WorkoutTemplate, TemplateExercise, User ✅
    - `src/types/api.ts` — API request/response types ✅

6. **Create API service layer** ✅
    - `src/services/api.ts` — axios instance with base URL and interceptors ✅
    - `src/services/workoutService.ts` — CRUD operations for workouts ✅
    - `src/services/exerciseService.ts` — read-only access to exercise catalog ✅
    - `src/services/templateService.ts` — CRUD operations for workout templates ✅
    - `src/services/userService.ts` — user data retrieval ✅

7. **Create custom hooks** ✅
    - `src/hooks/useWorkouts.ts` — fetch and manage workout list ✅
    - `src/hooks/useWorkout.ts` — fetch single workout by ID ✅
    - `src/hooks/useTemplates.ts` — fetch and manage templates ✅
    - `src/hooks/useInitData.ts` — extract and cache Telegram init data (user identity) ✅

8. **Built-in exercise database** ✅
    - `src/data/exercises.json` — ~50-100 common exercises with name, muscleGroup, equipment ✅
    - `src/services/exerciseService.ts` — reads from this JSON file (mocked via API later) ✅

### Phase 3: Page Components ✅ Completed

9. **Home page (`/`)** ✅
    - Dashboard with quick actions: "New Workout", "View History", "Templates" ✅
    - Summary stats: total workouts this week, recent workouts list ✅
    - Navigation to all other pages ✅

10. **Workout creation/editing page (`/workout/new`, `/workout/:id/edit`)** ✅
     - Date picker ✅
     - Duration input ✅
     - Exercise search/select from built-in catalog ✅
     - For each exercise: add sets with reps, weight, rest time ✅
     - Notes field ✅
     - Save/cancel buttons ✅

11. **Workout detail page (`/workout/:id`)** ✅
     - Display all exercises, sets, reps, weight, rest times ✅
     - Edit and delete actions ✅
     - Back navigation ✅

12. **Workout history page (`/history`)** ✅
     - List of past workouts sorted by date (newest first) ✅
     - Filter by date range (last week, last month, custom) ✅
     - Filter by exercise/muscle group ✅
     - Tap to view workout details ✅

13. **Statistics page (`/stats`)** ✅
     - Weekly workout frequency chart (bar chart) ✅
     - Volume progression over time (line chart) ✅
     - Muscle group breakdown (pie/donut chart) ✅
     - Personal bests table ✅

14. **Workout templates page (`/templates`)** ✅
     - List of saved templates ✅
     - Create new template from scratch ✅
     - Create template from a completed workout ✅
     - Delete templates ✅

15. **Template detail / start workout page (`/templates/:id/start`)** ✅
     - Shows template exercises with target sets/reps/rest ✅
     - "Start Workout" button that creates a new workout from the template ✅

### Phase 3.5: Deployment Test Data Schema + Offline Fallback 🆕 Added

16. **Seed mock API for deployment testing**
     - Populate `mock-api/db.json` with sample `workouts` entries covering multiple weeks, muscle groups, and exercises to demonstrate charts and history filters ✅
     - Populate `mock-api/db.json` with sample `templates` entries (e.g., "Push Day", "Leg Day") to test template listing and workout creation from template ✅
     - Ensure sample data uses valid UUIDs and references existing exercise IDs from `src/data/exercises.json` ✅
     - Add a script or instruction to reset mock data to seed state for repeated deployment validation ✅

17. **LocalStorage fallback for offline/deployment testing**
     - Create `src/services/localStorageService.ts` with CRUD operations for workouts and templates using `localStorage` ✅
     - Modify `src/services/workoutService.ts` to try API first, fall back to `localStorageService` on failure ✅
     - Modify `src/services/templateService.ts` to try API first, fall back to `localStorageService` on failure ✅
     - Create `src/utils/seedLocalStorage.ts` to populate `localStorage` with mock data from `mock-api/db.json` when empty ✅
     - Call `seedLocalStorageIfEmpty()` on app startup in `src/index.tsx` ✅

### Phase 4: UI/UX Polish 🚧 In Progress

17. **Telegram theme integration** ✅
     - Ensure all pages respect dark/light mode via `themeParams` ✅
     - Use Telegram UI components consistently (`AppRoot`, `List`, `Section`, `Cell`, `Page`, etc.) ✅
     - Back button handling via `Page` component ✅

18. **Responsive and mobile-first design** ⏳ Pending
     - Verify all pages work on mobile viewports
     - Touch-friendly tap targets (minimum 44px)
     - Scrollable content areas

19. **Error handling and edge cases** ✅
     - Empty state for workout history ✅
     - Error boundary for page-level errors ✅
     - Network error handling in API service ✅
     - Validation on workout creation (at least one exercise, valid sets) ✅

### Phase 5: Deployment and Validation ⏳ Pending

20. **Update deployment config**
     - Update `homepage` in `package.json` if needed
     - Update `base` in `vite.config.ts`
     - Verify GitHub Pages workflow still works
     - Update `tonconnect-manifest.json` removal from `public/`

21. **Lint and type-check**
     - Run `npm run lint` — fix all issues
     - Run `npm run build` — verify production build succeeds
     - Run `npm run preview` — verify built app works

22. **Test in Telegram environment**
     - Deploy to GitHub Pages
     - Open in Telegram (desktop or mobile)
     - Verify init data flows correctly
     - Verify all CRUD operations work
     - Verify theme switching works

## Open Questions

1. **Mock API tool**: `json-server` is proposed, but the team should confirm this is acceptable or if another mock approach (e.g., MSW, MirageJS) is preferred.
2. **Exercise database size**: ~50-100 exercises is proposed; the exact count and which muscle groups/equipment to cover should be confirmed.
3. **Real API specification**: The real backend API is deferred ("later"). The API contract (endpoints, auth method, data format) should be defined before the real API is built.
4. **Chart library choice**: Recharts is proposed; the team should confirm this is acceptable or if Victory or another library is preferred.
5. **Data persistence for mock**: `json-server` writes to a local file; confirm this is sufficient for dev, or if an in-memory mock is preferred.

## Risks

1. **GitHub Pages limitations**: GitHub Pages serves static files only. The mock API for dev works locally, but the real API must be a separate service. CORS must be configured on the real API.
2. **Bundle size**: Adding Recharts and the exercise database increases the bundle. Tree-shaking and code-splitting should be used for the stats page.
3. **Telegram init data security**: The app uses Telegram init data for user identification. In production, the backend must validate the init data hash server-side to prevent spoofing.
4. **Data loss**: Without a real backend, workout data stored in the browser (localStorage) is fragile. The plan assumes the real API will provide persistence.

## Validation Steps

1. `npm run build` passes with zero errors
2. `npm run lint` passes with zero warnings
3. `npm run dev` starts and the app loads in a browser
4. All 5 routes navigate correctly
5. Workout CRUD operations work end-to-end
6. Workout history filters work
7. Statistics charts render with sample data
8. Templates can be created and used to start workouts
9. Production build (`npm run build`) deploys to GitHub Pages successfully
10. App loads correctly inside Telegram (desktop and mobile)

# Project Overview — Kaifa Frontend

> Generated: 2026-06-26  
> Purpose: Architectural reference for incoming engineers.

---

## 1. Tech Stack

| Layer            | Library / Version                                    |
|------------------|------------------------------------------------------|
| Framework        | Next.js 16.2.7 (App Router)                          |
| UI Library       | React 19.2.4                                         |
| Language         | TypeScript 5 (strict mode)                           |
| Styling          | Tailwind CSS 4, clsx, tailwind-merge                 |
| State Management | Zustand 5 (with `localStorage` persistence)          |
| Server State     | TanStack React Query 5                               |
| Forms            | React Hook Form 7 + Zod 4 validation                 |
| HTTP Client      | Axios 1 (client-side), native `fetch` (server-side)  |
| Testing          | Jest 30, Testing Library 16                          |
| Linting          | ESLint 9, Prettier 3                                 |
| Git Hooks        | Husky 9, lint-staged                                 |
| Package Manager  | pnpm (workspace-aware)                               |
| Containerization | Docker (multi-stage, node:24-alpine)                 |
| CI/CD            | GitHub Actions → GHCR → VPS via SSH                 |

---

## 2. Folder Structure

```
kaifa-fe/
├── .github/workflows/deploy.yml     # CI/CD pipeline
├── .husky/                          # pre-commit, pre-push hooks
├── public/                          # Static assets (logo, icons)
├── src/
│   ├── app/
│   │   ├── (assessment)/
│   │   │   ├── assessment/          # /assessment — AI chat assessment
│   │   │   └── grade/               # /grade — assessment result display
│   │   ├── (languages)/
│   │   │   └── languages/           # /languages — language selection
│   │   ├── (learning)/
│   │   │   ├── learn/               # /learn — AI learning chat
│   │   │   └── learning-path/       # /learning-path — view learning steps
│   │   ├── (syllabus)/
│   │   │   ├── modules/             # /modules — module list
│   │   │   └── syllabi/             # /syllabi — syllabus catalog
│   │   ├── api/
│   │   │   ├── assessment/          # chat, speech/stt, speech/tts, start
│   │   │   ├── auth/                # login, logout, me, refresh-token
│   │   │   ├── learning/            # chat, generate, speech/stt, speech/tts, start
│   │   │   └── syllabus/            # GET catalog
│   │   ├── globals.css
│   │   ├── layout.tsx               # Root layout (fonts, providers, toast)
│   │   ├── page.tsx                 # Login page (/)
│   │   └── providers.tsx            # React Query client setup
│   ├── components/
│   │   └── ui/                      # Button, Input, Label, Toast, NavIndicator
│   ├── features/
│   │   ├── assessment/              # Chat component, grade result, service, types
│   │   ├── auth/                    # LoginForm, LogoutButton, useAuth, store, JWT utils
│   │   ├── learning/                # LearningChat component, learning-path service, types
│   │   └── syllabus/                # Syllabus service, mock data, client, types
│   ├── lib/
│   │   ├── api/client.ts            # Axios wrapper (get/post/put/delete)
│   │   └── utils/cn.ts              # clsx + tailwind-merge helper
│   ├── stores/
│   │   └── auth.store.ts            # Zustand auth store (persisted)
│   ├── types/
│   │   └── api.types.ts             # Shared ApiResponse<T>, ApiError
│   └── proxy.ts                     # Next.js middleware — route protection
├── Dockerfile
├── docker-compose.yml
├── next.config.ts
├── tsconfig.json
└── jest.config.mjs
```

---

## 3. High-Level Architecture

Kaifa FE acts as a **BFF (Backend for Frontend)**. Pages never call the external API directly — they always go through Next.js Route Handlers, which manage authentication cookies and token refresh transparently.

```
Browser (React pages)
  │
  │  Axios calls to /api/*
  ▼
Next.js Route Handlers (BFF layer)
  │
  │  fetch() with Bearer token from httpOnly cookie
  ▼
External Backend API  ←  NEXT_PUBLIC_API_URL
  (AI, assessment, learning, syllabus, auth)
```

**Offline/degraded mode**: Every server-side service checks for `NEXT_PUBLIC_API_URL`. If absent, it returns mock/fallback data — the entire app is runnable without a backend connection.

---

## 4. Entry Points

| File | Role |
|------|------|
| `src/proxy.ts` | Next.js middleware — runs first on every non-asset request; enforces auth guards |
| `src/app/layout.tsx` | Root layout — wraps children in `QueryClientProvider` and global `ToastMessage` |
| `src/app/page.tsx` | `/` — Login page; authenticated users are redirected to `/languages` |
| `src/app/providers.tsx` | Initializes React Query client (staleTime 30s, retry 1, no window-focus refetch) |

---

## 5. Main Modules

### Features (vertical slices under `src/features/`)

| Feature | Key Files | Responsibility |
|---------|-----------|----------------|
| `auth` | `login-form.tsx`, `use-auth.ts`, `auth.service.ts`, `auth.store.ts`, `token-refresh.ts` | Login/logout, JWT cookie management, Zustand session state, server-side token refresh |
| `assessment` | `assessment-chat.tsx`, `assessment-grade-result.tsx`, `assessment.service.ts`, `assessment.client.ts` | AI-driven chat assessment with voice (STT/TTS), CEFR result rendering |
| `learning` | `learning-chat.tsx`, `learning-path.service.ts`, `learning.client.ts` | AI learning path generation, step-by-step chat sessions with voice |
| `syllabus` | `syllabus.service.ts`, `syllabus.client.ts`, `syllabus.mock.ts` | Catalog fetching, unit/module browsing, offline mock fallback |

### Shared Infrastructure

| Module | Purpose |
|--------|---------|
| `src/lib/api/client.ts` | Axios wrapper — resolves endpoints against `NEXT_PUBLIC_API_URL` or `/api/*` |
| `src/stores/auth.store.ts` | Zustand store for `isAuthenticated` + `user`; persisted to `localStorage` as `auth-storage` |
| `src/components/ui/` | Headless-style primitives: `Button`, `Input`, `Label`, `ToastMessage`, `NavPendingIndicator`, `RouteLoadingRobot` |
| `src/types/api.types.ts` | Shared `ApiResponse<T>` and `ApiError` interfaces |

---

## 6. External Services

| Service | Env Var | Notes |
|---------|---------|-------|
| External Backend API | `NEXT_PUBLIC_API_URL` | Primary backend for all AI, auth, syllabus, learning, and assessment logic |
| Syllabus API (optional override) | `SYLLABUS_API_URL` | If set, used instead of `NEXT_PUBLIC_API_URL` for syllabus endpoints only |
| Google Fonts (Geist) | — | Loaded via Next.js `next/font/google` at build/runtime |
| GHCR | GitHub token | Container registry for deployment images |

All backend communication is proxied through Next.js route handlers. The browser never calls the external backend directly.

---

## 7. Database Access

This application has **no direct database access**. All persistence is delegated:

| Storage | Mechanism | What is stored |
|---------|-----------|----------------|
| Remote backend | External API | All domain data (users, syllabi, assessment results, learning state) |
| `localStorage` | Zustand `persist` middleware | Auth session (`isAuthenticated`, `user`) under key `auth-storage` |
| `sessionStorage` | Manual reads/writes | Assessment result per module under `kaifa:assessment-result:{moduleId}` and `kaifa:assessment-result:latest` |

---

## 8. Authentication

**Mechanism**: JWT tokens stored as server-set httpOnly cookies.

### Flow

1. User submits login form → `POST /api/auth/login` (Next.js BFF)
2. BFF proxies credentials to `${NEXT_PUBLIC_API_URL}/auth/login`
3. On success, server sets two httpOnly cookies via `setAuthCookies()`:
   - `auth-token` (access token) — `httpOnly`, `SameSite=Lax`, `Secure` in prod
   - `refresh-token` (refresh token) — same flags
4. Zustand `auth.store` records `isAuthenticated: true` in `localStorage`
5. `proxy.ts` middleware checks for `auth-token` cookie on every page request:
   - Missing token → redirect to `/`
   - Authenticated user on `/` → redirect to `/languages`
6. On 401 from backend, `fetchWithAuthRefresh()` automatically:
   - Calls `/auth/refresh-token` on the external API
   - Updates cookies on the response
   - Retries the original request

### Known Issue: `/api/auth/me` is mocked
`src/app/api/auth/me/route.ts` returns user data from a hardcoded `MOCK_USERS` array keyed by `tokenId` (`mock-token-1`, `mock-token-2`). Real production tokens will never match this lookup, making the `/me` endpoint non-functional against a live backend.

### User Roles
The `User` type defines `role: 'student' | 'teacher' | 'admin'`, but no role-based routing or feature gating is implemented in the UI.

---

## 9. API Structure

All route handlers live under `src/app/api/`. They act as a proxy/BFF layer.

### Auth

| Route | Method | Handler logic |
|-------|--------|---------------|
| `/api/auth/login` | POST | Proxies to external `auth/login`, sets httpOnly cookies |
| `/api/auth/logout` | POST | Deletes `auth-token` and `refresh-token` cookies |
| `/api/auth/me` | GET | **Mocked** — returns user from hardcoded array keyed by token |
| `/api/auth/refresh-token` | POST | Calls external `auth/refresh-token`, updates cookies |

### Syllabus

| Route | Method | Handler logic |
|-------|--------|---------------|
| `/api/syllabus?language=` | GET | Fetches and normalizes syllabus catalog; falls back to mock data |

### Assessment

| Route | Method | Handler logic |
|-------|--------|---------------|
| `/api/assessment/start` | POST | Starts AI assessment session via external API |
| `/api/assessment/chat` | POST | Sends user message; normalizes AI response shape |
| `/api/assessment/speech/stt` | POST | Streams audio blob to external STT endpoint |
| `/api/assessment/speech/tts` | POST | Proxies TTS request; returns `audio/mpeg` stream |

### Learning

| Route | Method | Handler logic |
|-------|--------|---------------|
| `/api/learning/generate` | POST | Generates personalized learning path via external API |
| `/api/learning/start` | POST | Opens a learning chat session (called from server-side service) |
| `/api/learning/chat` | POST | Sends message in learning chat; refreshes token if needed |
| `/api/learning/speech/stt` | POST | Speech-to-text for learning mode |
| `/api/learning/speech/tts` | POST | Text-to-speech for learning mode |

**Token refresh**: All learning and assessment routes call `fetchWithAuthRefresh()` which automatically handles 401s by refreshing the token and retrying.

---

## 10. Environment Variables

| Variable | Required | Scope | Description |
|----------|----------|-------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes (production) | Client + Server | Base URL of the external backend. Without it, app uses mock/offline data. Passed as Docker build-arg. |
| `SYLLABUS_API_URL` | No | Server only | Override for syllabus API. Falls back to `NEXT_PUBLIC_API_URL` if unset. |
| `NODE_ENV` | Auto | Server | Set to `production` in Docker runner stage |
| `NEXT_TELEMETRY_DISABLED` | Auto | Build + Runtime | Set to `1` in Dockerfile; disables Next.js telemetry |

> **Warning**: `NEXT_PUBLIC_API_URL` is browser-visible by convention. For a true BFF, backend calls from Route Handlers should use a server-only variable (e.g., `API_URL`). Currently all server-side services read `NEXT_PUBLIC_API_URL`, which means the external API base URL is embedded in the client bundle.

---

## 11. Build & Deployment Process

### Local Development
```bash
pnpm install
pnpm dev          # http://localhost:3000
```

### CI/CD Pipeline (`.github/workflows/deploy.yml`)

Triggered on push to `main`:

1. **Build & Push** job:
   - Builds multi-stage Docker image with `NEXT_PUBLIC_API_URL` as a build-arg (from GitHub Secret)
   - Pushes to GHCR as:
     - `ghcr.io/dev-keuber/kaifa-fe:latest`
     - `ghcr.io/dev-keuber/kaifa-fe:{git-sha}`
   - Uses GitHub Actions layer cache for faster rebuilds

2. **Deploy** job (depends on build):
   - SSHes into VPS using `appleboy/ssh-action`
   - Pulls latest image from GHCR
   - Runs `docker compose up -d --remove-orphans` in `/opt/kaifa/kaifa-fe`

### Docker Image (3-stage build)
| Stage | Base | Purpose |
|-------|------|---------|
| `deps` | `node:24-alpine` | Installs pnpm, runs `pnpm install --frozen-lockfile` |
| `builder` | `node:24-alpine` | Copies source, injects `NEXT_PUBLIC_API_URL`, runs `next build` |
| `runner` | `node:24-alpine` | Copies standalone output only; runs as non-root `nextjs:1001` user on port 3000 |

The build uses `output: 'standalone'` in `next.config.ts`, producing a minimal self-contained server.

### Git Hooks (Husky)
| Hook | Command |
|------|---------|
| `pre-commit` | `lint-staged` → ESLint + Prettier on staged `.ts/.tsx` files |
| `pre-push` | `pnpm type-check && pnpm test` |

> **Note**: CI has no lint/test step. Quality gates are enforced locally only via husky.

---

## 12. Important Design Patterns

### 1. Feature-Sliced Architecture
Each feature under `src/features/` is self-contained with `components/`, `hooks/`, `services/`, `types/`, `schemas/`, and `server/` sub-folders. Cross-feature imports go through typed public exports.

### 2. BFF with Transparent Token Refresh
`fetchWithAuthRefresh()` in `src/features/auth/server/token-refresh.ts` is the central utility for all authenticated server-side API calls. It:
- Attaches `Authorization: Bearer` header from the `auth-token` cookie
- On 401, fetches a new token via external `auth/refresh-token`
- Retries the original request with the new token
- Returns new token data so the caller can update cookies on the response

### 3. Offline/Mock Fallback
All server-side service functions (`getSyllabus`, `generateLearningPath`, `startLearningChat`, `startAssessment`) check for `NEXT_PUBLIC_API_URL` at runtime. If absent, they return deterministic mock data, making the app fully operable in local development without a backend.

### 4. Server vs. Client Service Split
Each feature has two service layers:
- **Server service** (`*.service.ts`): Called from Next.js Route Handlers using native `fetch` + `next/headers` (for cookie access)
- **Client service** (`*.client.ts`): Called from React components via `apiClient` (Axios) to the `/api/*` BFF routes

### 5. Defensive API Normalization
`syllabus.service.ts` and `assessment/chat/route.ts` include extensive normalization logic to handle varying API response shapes (multiple possible field names, type coercions, fallback IDs). This guards against backend schema changes or inconsistencies.

### 6. Copy Objects for i18n
Each page defines a `*Copy` object typed as `Record<SyllabusLanguage, {...}>` with English and Arabic translations. Arabic strings include RTL content. No third-party i18n library is used.

### 7. sessionStorage for Assessment Result
The grade result from the assessment chat is stored in `sessionStorage` under `kaifa:assessment-result:{moduleId}` so the `/grade` page can display it without an extra API call. This survives page navigation but not tab close or cross-tab access.

### 8. Custom Event Toast
`ToastMessage` listens to a global `kaifa-toast-message` CustomEvent on `window`. Any component can trigger it via `queueToastMessage(message)` without prop drilling or a context provider.

### 9. React Query Caching Strategy
- `staleTime: 30_000` — syllabus data is considered fresh for 30 seconds
- `refetchOnWindowFocus: false` — no background refetch on tab switch
- `retry: 1` for queries, `retry: 0` for mutations
- Learning path and chat session queries are keyed by module ID + level/step to avoid re-fetching when navigating back

---

## 13. Potential Technical Debt

| # | Issue | Location | Severity |
|---|-------|----------|----------|
| 1 | `/api/auth/me` is mocked with hardcoded users; real tokens never match | `src/app/api/auth/me/route.ts` | High |
| 2 | `setUser()` in auth store is never called — `user` is always `null` in Zustand after login | `src/features/auth/hooks/use-auth.ts` | High |
| 3 | `NEXT_PUBLIC_API_URL` is browser-visible; used for server-to-server calls, exposing backend URL in the client bundle | All service files | Medium |
| 4 | `loginService()` in `auth.service.ts` also sets cookies via `document.cookie` (not httpOnly), duplicating what the server BFF does | `src/features/auth/services/auth.service.ts` | Medium |
| 5 | No CI test/lint step in the GitHub Actions workflow — quality gates are only local (husky) | `.github/workflows/deploy.yml` | Medium |
| 6 | `docker-compose.yml` has no `NEXT_PUBLIC_API_URL` env var — unclear how production container receives it at runtime vs. build time | `docker-compose.yml` | Medium |
| 7 | Arabic mock fallback is missing — `syllabus.mock.ts` contains only English syllabi; requesting Arabic without a backend returns `null` | `src/features/syllabus/data/syllabus.mock.ts` | Medium |
| 8 | Assessment grade result lost on tab close or deep-link — stored only in `sessionStorage` | `src/features/assessment/components/assessment-grade-result.tsx` | Low |
| 9 | Magic hardcoded hex colors in Tailwind classes throughout all pages — no design tokens | All page files | Low |
| 10 | `pnpm-workspace.yaml` present but contains only one workspace — leftover monorepo scaffold | `pnpm-workspace.yaml` | Low |
| 11 | Pre-commit hook contains a developer's personal name ("Fandi") | `.husky/pre-commit` | Low |
| 12 | Coverage config excludes all of `src/app/` — route handlers and pages have zero coverage requirement | `jest.config.mjs` | Low |
| 13 | `CEFR` levels are free-form strings (e.g., `'A1'`, `'B1'`) — no enum validation | Spread across types | Low |
| 14 | User roles (`student \| teacher \| admin`) defined in types but no RBAC implemented anywhere | `src/features/auth/types/auth.types.ts` | Low |

---

## 14. Missing Documentation

1. **External Backend API contract**: No OpenAPI/Swagger spec or stable schema definition. The frontend's defensive normalization code is evidence the backend shape is not guaranteed.
2. **Production auth flow**: No documentation on what real JWTs contain, how `/api/auth/me` is meant to work in production, or how the mock should be replaced.
3. **Speech API format**: No documentation on the expected audio format for STT (currently assumes `audio/webm`) or the TTS output format.
4. **`SYLLABUS_API_URL` vs `NEXT_PUBLIC_API_URL`**: No documented use-case for running a separate syllabus backend.
5. **Assessment → Grade → Learning flow**: No sequence diagram for the full multi-step user journey.
6. **Arabic/RTL support scope**: Partial Arabic translation exists; no documentation on completeness, RTL layout behavior, or Arabic font loading.
7. **README.md is stale**: References a folder structure that no longer exists (e.g., `(auth)/login/`); missing `(assessment)`, `(learning)`, and `(syllabus)` route groups.
8. **CEFR level enumeration**: No documentation on which CEFR levels the backend uses or how the fallback `'B1'` default was chosen.

---

## 15. Questions That Cannot Be Answered From This Codebase

1. **What does the external backend API actually return?** The extensive normalization in `syllabus.service.ts` and `assessment/chat/route.ts` suggests the schema is inconsistent or actively changing. There is no contract or schema file in this repo.

2. **Is `/api/auth/me` intentionally a mock?** The mock only matches tokens `mock-token-1` and `mock-token-2`. Real users authenticated against the external backend can never retrieve their profile through this endpoint.

3. **How does `NEXT_PUBLIC_API_URL` get into the running container?** It is baked at Docker build time as a build-arg but not injected at runtime in `docker-compose.yml`. Changing the API URL requires a full image rebuild.

4. **What is the intended purpose of `SYLLABUS_API_URL`?** Is the syllabus hosted on a separate service? Is it expected to differ from the main API in any environment?

5. **Is Arabic (RTL) language fully supported?** Arabic UI copy exists, but there is no RTL CSS reset, no Arabic font (`next/font`), and no Arabic mock data. The extent of Arabic support is unclear.

6. **What are the valid CEFR levels the backend assigns?** The code accepts any string and defaults to `'B1'`. Are levels `A1`, `A2`, `B1`, `B2`, `C1`, `C2` the expected set?

7. **What is the user role model in practice?** Types define `student | teacher | admin`, but no feature in the app behaves differently based on role. Is RBAC planned?

8. **How does the real backend's token work with the `/api/auth/me` mock?** The mock lookup uses a `tokenId` string as the cookie value. Real JWTs would be multi-part base64 strings and would never match `mock-token-1`.

9. **Why is `pnpm-workspace.yaml` present?** It contains only the root package. Is a monorepo (e.g., a separate backend or mobile app) planned in this repository?

10. **What happens to the assessment result after the session?** The grade is stored in `sessionStorage` — it is lost when the tab closes. Is there a backend endpoint to fetch past assessment results, and is it planned to be wired up?

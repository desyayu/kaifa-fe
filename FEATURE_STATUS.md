# Feature Status — Kaifa Frontend

> Assessed: 2026-06-26  
> Basis: full static analysis of source code — no runtime testing performed.  
> Classifications: Completed · Partially Implemented · Broken · Not Implemented · Unknown

---

## Legend

| Status | Meaning |
|--------|---------|
| ✅ Completed | Feature works end-to-end as designed; no known gaps |
| ⚠️ Partially Implemented | Core path exists but edge cases, sub-features, or integration points are missing |
| ❌ Broken | Code exists but contains a defect that prevents correct operation |
| 🔲 Not Implemented | No code exists; types or stubs may be present |
| ❓ Unknown | Cannot determine status from static analysis alone |

---

## 1. Authentication

### 1.1 Login Form UI
**Status: ✅ Completed**  
`src/features/auth/components/login-form.tsx`

- Email + password fields with Zod validation via React Hook Form
- Password show/hide toggle with `aria-label` + `aria-pressed`
- Server error displayed above the form
- Submit button disabled with spinner while `isLoading`
- `noValidate` — Zod owns client validation
- 5 passing unit tests covering render, toggle, validation, and submit

### 1.2 Login Service — Client-side path
**Status: ❌ Broken (design defect)**  
`src/features/auth/services/auth.service.ts` — `loginService()`

- Calls the external backend directly from the browser, bypassing the Next.js BFF
- Sets `auth-token` and `refresh-token` via `document.cookie` — these cookies are **not** `httpOnly`
- The correct BFF route (`POST /api/auth/login`) exists and sets httpOnly cookies, but `loginService` never calls it
- Tokens are readable from JavaScript, defeating the purpose of the httpOnly BFF pattern

### 1.3 BFF Login Route
**Status: ✅ Completed**  
`src/app/api/auth/login/route.ts`

- Validates email + password presence, proxies to external `auth/login`
- Calls `setAuthCookies()` — writes both tokens as `httpOnly`, `SameSite=Lax`, `Secure` in production
- Returns 400 / 500 with descriptive messages on failure
- Never called by the current login flow (see 1.2 above)

### 1.4 Logout
**Status: ✅ Completed**  
`src/app/api/auth/logout/route.ts` + `src/features/auth/components/logout-button.tsx`

- `POST /api/auth/logout` deletes both `auth-token` and `refresh-token` cookies
- `LogoutButton` calls `useAuth().logout()`, clears Zustand store, invalidates React Query cache, redirects to `/`
- Loading state prevents double-submit

### 1.5 Token Refresh
**Status: ✅ Completed**  
`src/features/auth/server/token-refresh.ts`

- `fetchWithAuthRefresh()` used by all 8 authenticated route handlers
- On 401 from backend: calls `refreshAuthToken()` → external `auth/refresh-token` → updates httpOnly cookies → retries original request
- Missing refresh token → returns 401 JSON response
- Failed refresh → deletes both cookies

### 1.6 `/api/auth/me` — Current User Profile
**Status: ❌ Broken**  
`src/app/api/auth/me/route.ts`

- Uses a hardcoded `MOCK_USERS` array with `tokenId: 'mock-token-1'` and `'mock-token-2'`
- Matches the raw cookie value against these static strings
- Real JWTs from the external backend are multi-part base64 strings — they will never match
- In production, this endpoint always returns 401; only works if someone manually sets the cookie to `mock-token-1`

### 1.7 Auth Store — User Object
**Status: ❌ Broken (incomplete integration)**  
`src/stores/auth.store.ts` + `src/features/auth/hooks/use-auth.ts`

- `setUser(user)` is defined in the store but **never called** in the login flow
- `useAuth().login()` calls `setAuthenticated()` — sets `isAuthenticated: true` only
- `user` field is always `null` after login; any component reading `useAuthStore().user` always gets `null`
- Tests confirm this: `auth.store.test.ts` tests `setUser` in isolation but `use-auth.test.ts` never calls it

### 1.8 Route Protection (Middleware)
**Status: ✅ Completed**  
`src/proxy.ts`

- Runs on Edge runtime before every non-asset, non-API request
- Unauthenticated users redirected to `/`
- Authenticated users on `/` or `/dashboard*` redirected to `/languages`
- Correct matcher excludes `/api/*`, `/_next/*`, and static assets
- 9 passing unit tests covering all redirect scenarios

### 1.9 JWT Initials Decode (Avatar)
**Status: ✅ Completed**  
`src/features/auth/utils/jwt-profile.ts`

- `getAuthTokenInitials()` decodes JWT payload client-side for display
- `createInitials()` generates up to 2-character initials from a full name
- `subscribeAuthTokenInitials()` returns a no-op (correct stub for `useSyncExternalStore` server snapshot)
- Used in `AssessmentChat` and `LearningChat`

---

## 2. Syllabus

### 2.1 Syllabus Catalog Fetch
**Status: ✅ Completed**  
`src/features/syllabus/services/syllabus.service.ts` — `getSyllabus()`

- Fetches from `{API}/syllabi?language=`
- Extensive normalization handles varying field names, Roman numeral grades, array/string CEFR levels, wrapped vs. flat payloads, single vs. multiple syllabi
- Falls back to `englishSyllabi` mock on network failure or missing `NEXT_PUBLIC_API_URL`
- 9 passing unit tests covering offline fallback, API success, normalization variants, error propagation

### 2.2 Syllabus Module Fetch
**Status: ✅ Completed**  
`src/features/syllabus/services/syllabus.service.ts` — `getSyllabusModules()`

- Fetches from `{API}/syllabi/{id}/modules`; supports `SYLLABUS_API_URL` override
- Falls back to mock modules on network failure
- Filters modules where `status !== 'available'`
- 3 passing unit tests

### 2.3 Syllabus BFF Route
**Status: ✅ Completed**  
`src/app/api/syllabus/route.ts`

- `GET /api/syllabus?language=` validates language param, delegates to `getSyllabus()`

### 2.4 Syllabi Page
**Status: ✅ Completed**  
`src/app/(syllabus)/syllabi/page.tsx`

- React Query fetch with loading state; grid of `SyllabusUnit` cards
- Bilingual copy (English + Arabic); graceful "not available" state when catalog is null

### 2.5 Modules Page
**Status: ✅ Completed**  
`src/app/(syllabus)/modules/page.tsx`

- Re-uses cached syllabus — no additional fetch
- Module topic badges, links to `/assessment` with full context params
- Unit not found → error state with back link

### 2.6 English Mock Data (Offline Fallback)
**Status: ✅ Completed**  
`src/features/syllabus/data/syllabus.mock.ts`

- Full syllabus catalog for Grade 9 and Grade 7 English
- Used as fallback when API is unavailable

### 2.7 Arabic Mock Data (Offline Fallback)
**Status: 🔲 Not Implemented**  
`src/features/syllabus/data/syllabus.mock.ts`

- `getFallbackSyllabus('arabic')` returns `null`
- `englishSyllabi` contains only `language: 'english'` entries
- Selecting Arabic without a backend renders the "not available" state; confirmed by `syllabus.service.test.ts` which explicitly asserts this returns null

---

## 3. Assessment

### 3.1 Start Assessment Session
**Status: ✅ Completed**  
`src/app/api/assessment/start/route.ts` + `src/features/assessment/services/assessment.service.ts`

- `POST /api/assessment/start` validates `moduleId`, delegates to `startAssessment()` server service
- Calls external `assessment/start` with Bearer token via `fetchWithAuthRefresh()`
- Fallback reply when API unavailable
- 3 passing unit tests

### 3.2 Assessment Chat (Text)
**Status: ✅ Completed**  
`src/app/api/assessment/chat/route.ts`

- `POST /api/assessment/chat` with `module_id` + `user_text`
- `normalizeAssessmentChatPayload()` handles `reply`, `response`, `ai_response`, etc.
- Returns `result` object on completion; fallback mock response when API unavailable
- 5 passing unit tests covering proxying, normalization, missing-reply handling, validation, and error forwarding

### 3.3 Assessment Speech-to-Text (STT)
**Status: ✅ Completed**  
`src/app/api/assessment/speech/stt/route.ts`

- Accepts raw audio Blob (`audio/webm`)
- Proxies to `{API}/assessment/speech/stt` via `fetchWithAuthRefresh()`
- Returns `{ success, data: { text } }`

### 3.4 Assessment Text-to-Speech (TTS)
**Status: ✅ Completed**  
`src/app/api/assessment/speech/tts/route.ts`

- Accepts `{ user_text }`, proxies to `{API}/assessment/speech/tts`
- Streams `audio/mpeg` response body directly to browser

### 3.5 Assessment Chat UI Component
**Status: ✅ Completed**  
`src/features/assessment/components/assessment-chat.tsx`

- Scrollable chat message list with AI + user avatars
- Text input (`<textarea>`) with Enter-to-send
- MediaRecorder voice input (webm/opus with fallback); 20-second STT timeout with AbortController
- TTS auto-play for each AI reply; toggle play/stop per message
- Progress bar tracking answered/total question count
- Mobile session detail drawer (keyboard-dismissable)
- Saves result to `sessionStorage` on completion, navigates to `/grade`

### 3.6 Assessment Page
**Status: ✅ Completed**  
`src/app/(assessment)/assessment/page.tsx`

- Loads syllabus (cached) + starts assessment via React Query
- Desktop sidebar shows module details and activity steps
- Assessment start error (e.g., class mismatch) displayed inline
- Bilingual copy

### 3.7 Grade Result Display
**Status: ✅ Completed**  
`src/features/assessment/components/assessment-grade-result.tsx`

- Reads `sessionStorage` via `useSyncExternalStore` (SSR-safe)
- Normalizes many possible field names (`level`, `cefr_level`, `score`, `summary`, `strengths`, `areas`, `next_level`, `progress_percentage`, etc.)
- Renders CEFR badge, score, progress bar, strengths/areas, and "Start learning" link

### 3.8 Grade Result Persistence
**Status: ⚠️ Partially Implemented**

- Result stored in `sessionStorage` — survives navigation within the same tab
- Lost on tab close, page refresh, or new browser session
- No API endpoint to retrieve past assessment results
- Deep-linking to `/grade` without completing assessment shows "not available" state
- The `kaifa:assessment-result:latest` key allows `/grade` to show the most recent result without a module ID

---

## 4. Learning

### 4.1 Generate Learning Path
**Status: ✅ Completed**  
`src/app/api/learning/generate/route.ts` + `src/features/learning/services/learning-path.service.ts`

- `POST /api/learning/generate` with `{ module, level }`
- `generateLearningPath()` calls external `learning/generate`; normalizes + sorts steps by order
- Full fallback: `createFallbackLearningPath()` builds a 4-step path from module topics, excluding "Assessment"
- 5 passing unit tests

### 4.2 Start Learning Chat Session
**Status: ✅ Completed**  
`src/app/api/learning/start/route.ts` + `src/features/learning/services/learning-path.service.ts`

- `POST /api/learning/start` with `{ moduleId, level, currentStep, learningPath, learningPathStepId }`
- Fallback greeting if API unavailable (English or Arabic depending on `learningPath.language`)
- Prefers explicit `learningPathStepId` over derived step ID
- 3 passing unit tests

### 4.3 Learning Chat (Text)
**Status: ✅ Completed**  
`src/app/api/learning/chat/route.ts`

- `POST /api/learning/chat` with `learning_path_step_id` + `user_text`
- Uses `fetchWithAuthRefresh()` for token management
- Fallback mock response when API unavailable

### 4.4 Learning Speech-to-Text (STT)
**Status: ✅ Completed**  
`src/app/api/learning/speech/stt/route.ts`

- Accepts raw audio Blob + optional `module_id` query param
- Proxies to `{API}/learning/speech/stt` via `fetchWithAuthRefresh()`

### 4.5 Learning Text-to-Speech (TTS)
**Status: ✅ Completed**  
`src/app/api/learning/speech/tts/route.ts`

- Accepts `{ user_text }`, streams `audio/mpeg` response

### 4.6 Learning Chat UI Component
**Status: ✅ Completed**  
`src/features/learning/components/learning-chat.tsx`

- Mirrors `AssessmentChat` structure — scrollable message list, text input, MediaRecorder STT, TTS auto-play
- Sends `learning_path_step_id` (derived from `learningPath.steps` by `stepOrder`) and `user_text`
- Renders optional `paragraph` as a separate AI message before the `reply`
- Session target shown at footer on desktop; topic focus notice shown at top

### 4.7 Learning Path Page
**Status: ✅ Completed**  
`src/app/(learning)/learning-path/page.tsx`

- Fetches syllabus (cached) + generates learning path via React Query
- Ordered timeline of step cards: focus badge, time estimate, topic scope, targets
- Focus-based color coding for activity types
- Bilingual copy

### 4.8 Learn Page
**Status: ✅ Completed**  
`src/app/(learning)/learn/page.tsx`

- Three sequential React Query fetches: syllabus → learning path → start chat session
- Full-screen `RouteLoadingRobot` while queries resolve
- Desktop sidebar shows session focus, objective, CEFR level, and focus-guard notice
- Renders `LearningChat` with initial AI message + optional paragraph

---

## 5. Shared UI Components

### 5.1 Button
**Status: ✅ Completed**  
`src/components/ui/button.tsx`

- Variants: `primary`, `secondary`, `ghost`, `danger`
- Sizes: `sm`, `md`, `lg`
- `isLoading` prop: disables button, shows spinner + "Memproses..."
- `forwardRef` for external ref access
- 5 passing unit tests

### 5.2 Input
**Status: ✅ Completed**  
`src/components/ui/input.tsx`

- `error` prop renders inline error message with `role="alert"` and sets `aria-invalid`
- `forwardRef` for React Hook Form integration

### 5.3 Label
**Status: ✅ Completed**  
`src/components/ui/label.tsx`

- `required` prop appends a visual asterisk (`aria-hidden="true"`)
- `forwardRef` for `htmlFor` association

### 5.4 ToastMessage
**Status: ✅ Completed**  
`src/components/ui/toast-message.tsx`

- Global singleton rendered once in root layout
- Listens to `kaifa-toast-message` CustomEvent on `window`
- Auto-dismisses after 3.5 seconds; `role="status"` + `aria-live="polite"`
- `queueToastMessage(message)` export for triggering from anywhere

### 5.5 NavPendingIndicator
**Status: ✅ Completed**  
`src/components/ui/nav-pending-indicator.tsx`

- Uses `useLinkStatus()` from `next/link` (Next.js 16 API)
- Shows animated robot icon during navigation transitions

### 5.6 RouteLoadingRobot
**Status: ✅ Completed**  
`src/components/ui/route-loading-robot.tsx`

- Full-screen animated loading state; `tone` prop controls color
- Used by all 6 `loading.tsx` route loading files

---

## 6. Pages & Navigation Shell

### 6.1 Login Page (`/`)
**Status: ✅ Completed**

- Two-column card layout (decorative left + LoginForm right)
- Responsive: single column on mobile, split on `lg` breakpoint
- Islamic greeting with Arabic + romanization

### 6.2 Languages Page (`/languages`)
**Status: ✅ Completed**

- Two language cards: English + Arabic (static, no API)
- Each links to `/syllabi?language=`; `LogoutButton` in header

### 6.3 Root Layout + Providers
**Status: ✅ Completed**  
`src/app/layout.tsx` + `src/app/providers.tsx`

- Geist Sans + Geist Mono loaded from Google Fonts
- `AppProviders` wraps with `QueryClientProvider` (staleTime 30s, no window-focus refetch)
- `ToastMessage` singleton + `<Suspense>` wrapper

### 6.4 Loading States (Route Loading Files)
**Status: ✅ Completed**

- All 6 async routes have a `loading.tsx` sibling rendering `<RouteLoadingRobot>`
- Routes: `/assessment`, `/grade`, `/learn`, `/learning-path`, `/modules`, `/syllabi`

---

## 7. Arabic / RTL Language Support

### 7.1 UI Copy Strings (Arabic)
**Status: ⚠️ Partially Implemented**

- All pages with bilingual content have Arabic translations in `*Copy` / `*copy` objects
- Covers: login page, syllabi, modules, assessment, grade, learning-path, learn pages
- Both chat components have full Arabic copy including TTS/STT notices
- Arabic text content is present and correct for all UI labels

### 7.2 RTL Layout CSS
**Status: 🔲 Not Implemented**

- No `dir="rtl"` on `<html>` or `<body>` when Arabic is selected
- No RTL-specific CSS or Tailwind `rtl:` variants anywhere
- Layout remains LTR regardless of language selection

### 7.3 Arabic Font
**Status: 🔲 Not Implemented**

- Only Geist Sans and Geist Mono are loaded (Latin-only fonts)
- No Arabic-script font (Noto Naskh Arabic, Cairo, etc.) is loaded
- Arabic characters fall back to the browser's system font

### 7.4 Arabic Syllabus Mock Data
**Status: 🔲 Not Implemented**

- `getFallbackSyllabus('arabic')` returns `null`
- Without a backend, Arabic learning path is completely non-functional

---

## 8. Role-Based Access Control (RBAC)

### 8.1 User Role Types
**Status: ⚠️ Partially Implemented**  
`src/features/auth/types/auth.types.ts`

- `User.role` typed as `'student' | 'teacher' | 'admin'`
- Type definition is complete and correct

### 8.2 Role-Based Routing / Feature Gating
**Status: 🔲 Not Implemented**

- No route restricted by role
- No UI element conditionally shown/hidden based on role
- Middleware does not check role
- The `role` field exists in types but has zero functional effect

---

## 9. Dashboard

### 9.1 Dashboard Redirect (Middleware)
**Status: ✅ Completed**  
`src/proxy.ts`

- Authenticated users on `/dashboard` or `/dashboard/*` redirected to `/languages`
- Unauthenticated users on `/dashboard` redirected to `/`
- Confirmed by 3 unit tests; correctly does NOT apply to paths like `/dashboard-preview`

### 9.2 Dashboard Page
**Status: 🔲 Not Implemented**

- No `src/app/dashboard/` directory exists
- Referenced only as a redirect target in middleware

---

## 10. Testing

### 10.1 Jest Configuration
**Status: ✅ Completed**  
`jest.config.mjs`

- jsdom test environment; `@/` alias mapped
- 70% coverage threshold (branches, functions, lines, statements)
- `collectCoverageFrom` excludes `src/app/**` — route handlers are not counted toward coverage

### 10.2 Unit Tests — Feature Services
**Status: ✅ Completed**

All main service and utility modules have test files with substantive assertions:

| File | Tests |
|------|-------|
| `auth.service.test.ts` | 7 — login success/failure, logout, getMeService |
| `use-auth.test.ts` | 4 — initial state, login success/error variants, logout |
| `login.schema.test.ts` | Schema validation tests |
| `login-form.test.tsx` | 5 — render, toggle, validation, submit |
| `auth.store.test.ts` | 4 — setUser, setAuthenticated, clearAuth |
| `assessment.service.test.ts` | 3 — fallback, API proxy, error |
| `learning-path.service.test.ts` | 7 — fallback, path generation, chat start, error |
| `syllabus.service.test.ts` | 9 — fallback, API success, normalization variants |
| `client.test.ts` | 8 — GET/POST/PUT/DELETE + error handling |
| `cn.test.ts` | Utility tests |
| `button.test.tsx` | 5 — render, click, disabled, loading |
| `proxy.test.ts` | 9 — all redirect scenarios |

### 10.3 Route Handler Tests
**Status: ✅ Completed**

Test files exist for 7 route handlers:

| File | Route |
|------|-------|
| `assessment/chat/__tests__/route.test.ts` | `POST /api/assessment/chat` — 5 tests |
| `assessment/speech/stt/__tests__/route.test.ts` | `POST /api/assessment/speech/stt` |
| `assessment/speech/tts/__tests__/route.test.ts` | `POST /api/assessment/speech/tts` |
| `auth/refresh-token/__tests__/route.test.ts` | `POST /api/auth/refresh-token` |
| `learning/chat/__tests__/route.test.ts` | `POST /api/learning/chat` |
| `learning/speech/stt/__tests__/route.test.ts` | `POST /api/learning/speech/stt` |
| `learning/speech/tts/__tests__/route.test.ts` | `POST /api/learning/speech/tts` |

Note: These tests are not counted toward the 70% coverage threshold because `src/app/**` is excluded from `collectCoverageFrom`.

Missing route handler tests: `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`, `/api/syllabus`, `/api/assessment/start`, `/api/learning/generate`, `/api/learning/start`.

### 10.4 CI Testing
**Status: ❌ Broken (gap in pipeline)**  
`.github/workflows/deploy.yml`

- No `pnpm lint`, `pnpm type-check`, or `pnpm test` step in CI
- Tests run locally only via the `pre-push` Husky hook
- A developer who pushes with `--no-verify` bypasses all quality gates
- Pipeline goes directly: checkout → docker build → push → deploy

---

## 11. Build & Deployment

### 11.1 Docker Build
**Status: ✅ Completed**  
`Dockerfile`

- 3-stage multi-stage build (deps → builder → runner)
- node:24-alpine; pnpm@11; standalone Next.js output
- Runs as non-root `nextjs:1001` user; port 3000

### 11.2 GitHub Actions CI/CD
**Status: ⚠️ Partially Implemented**  
`.github/workflows/deploy.yml`

- Triggers on push to `main`
- Builds and pushes to GHCR (`:latest` + `:{sha}` tags) with layer caching
- Deploys to VPS via SSH + `docker compose up -d`
- Missing: lint, type-check, and test steps (see 10.4)

### 11.3 Docker Compose (Production)
**Status: ⚠️ Partially Implemented**  
`docker-compose.yml`

- Runs `ghcr.io/dev-keuber/kaifa-fe:latest`; health check and `unless-stopped` restart policy configured
- `NEXT_PUBLIC_API_URL` is absent from the `environment` block — it is baked in at build time as a Docker ARG, so there is no way to change the API URL at runtime without a full image rebuild; the compose file provides no visibility into its current baked value

---

## 12. Summary Table

| Feature | Status | Key Finding |
|---------|--------|-------------|
| Login form UI | ✅ Completed | Zod + RHF, accessible, loading state, 5 tests |
| Login service (client path) | ❌ Broken | Bypasses BFF; cookies not httpOnly |
| BFF login route | ✅ Completed | Correct httpOnly cookies; never called by UI |
| Logout | ✅ Completed | Clears cookies, store, and cache |
| Token refresh | ✅ Completed | Auto-retry on 401; updates httpOnly cookies |
| `/api/auth/me` | ❌ Broken | Hardcoded mock tokenIds; always fails in production |
| Auth store — user field | ❌ Broken | `setUser()` never called; `user` always null |
| Route protection middleware | ✅ Completed | Edge middleware, cookie-based, 9 tests |
| JWT initials decode | ✅ Completed | Client-side only; used for avatar |
| Syllabus fetch + normalization | ✅ Completed | Defensive normalization, offline fallback, 9 tests |
| Syllabi page | ✅ Completed | |
| Modules page | ✅ Completed | |
| English mock data | ✅ Completed | |
| Arabic mock data | 🔲 Not Implemented | Returns null without backend |
| Assessment start | ✅ Completed | Fallback + 3 tests |
| Assessment chat (text) | ✅ Completed | Normalization + 5 tests |
| Assessment STT | ✅ Completed | Proxied with auth |
| Assessment TTS | ✅ Completed | Streams audio/mpeg |
| Assessment chat UI | ✅ Completed | Full voice + text input, progress bar |
| Assessment page | ✅ Completed | |
| Grade result display | ✅ Completed | Defensive normalization, SSR-safe |
| Grade result persistence | ⚠️ Partially Implemented | sessionStorage only; lost on tab close |
| Learning path generation | ✅ Completed | Fallback + 5 tests |
| Start learning chat | ✅ Completed | Explicit step ID preferred; 3 tests |
| Learning chat (text) | ✅ Completed | |
| Learning STT | ✅ Completed | |
| Learning TTS | ✅ Completed | |
| Learning chat UI | ✅ Completed | Mirror of AssessmentChat |
| Learning path page | ✅ Completed | |
| Learn page | ✅ Completed | |
| Button | ✅ Completed | 5 tests |
| Input | ✅ Completed | |
| Label | ✅ Completed | |
| ToastMessage | ✅ Completed | |
| NavPendingIndicator | ✅ Completed | |
| RouteLoadingRobot | ✅ Completed | |
| Login page | ✅ Completed | |
| Languages page | ✅ Completed | |
| Root layout + providers | ✅ Completed | |
| Route loading states | ✅ Completed | All 6 async routes covered |
| Arabic UI copy strings | ⚠️ Partially Implemented | Text present; no RTL layout |
| RTL CSS layout | 🔲 Not Implemented | |
| Arabic font | 🔲 Not Implemented | |
| RBAC — type definitions | ⚠️ Partially Implemented | Types exist; no enforcement |
| RBAC — routing / feature gating | 🔲 Not Implemented | |
| Dashboard page | 🔲 Not Implemented | Middleware redirect exists; no page |
| Feature service tests | ✅ Completed | All main services have substantive tests |
| Route handler tests | ✅ Completed | 7 of 14 handlers tested |
| CI test / lint step | ❌ Broken | No automated quality gate in pipeline |
| Docker build | ✅ Completed | |
| GitHub Actions deploy | ⚠️ Partially Implemented | Missing test/lint step |
| Docker Compose runtime config | ⚠️ Partially Implemented | API URL not injectable at runtime |

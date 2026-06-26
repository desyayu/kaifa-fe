# Dependency Map — Kaifa Frontend

> All `@/` aliases resolve to `src/`. External packages (React, Next.js, Axios, Zustand, etc.) are omitted — only internal module edges are shown.

---

## 1. Module Dependency Graph

Reading top-down, each layer only imports from layers below or at the same level.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  LAYER 6 — Pages & Route Handlers                                           │
│                                                                             │
│  app/page.tsx (/)                                                           │
│  app/(languages)/languages/page.tsx                                         │
│  app/(syllabus)/syllabi/page.tsx                                            │
│  app/(syllabus)/modules/page.tsx                                            │
│  app/(assessment)/assessment/page.tsx                                       │
│  app/(assessment)/grade/page.tsx                                            │
│  app/(learning)/learning-path/page.tsx                                      │
│  app/(learning)/learn/page.tsx                                              │
│                                                                             │
│  app/api/auth/{login,logout,me,refresh-token}/route.ts                      │
│  app/api/syllabus/route.ts                                                  │
│  app/api/assessment/{start,chat,speech/stt,speech/tts}/route.ts             │
│  app/api/learning/{generate,start,chat,speech/stt,speech/tts}/route.ts      │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │ imports
┌──────────────────────────────▼──────────────────────────────────────────────┐
│  LAYER 5 — Feature Components                                               │
│                                                                             │
│  features/auth/components/login-form.tsx                                    │
│  features/auth/components/logout-button.tsx                                 │
│  features/assessment/components/assessment-chat.tsx                         │
│  features/assessment/components/assessment-grade-result.tsx                 │
│  features/learning/components/learning-chat.tsx                             │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │ imports
┌──────────────────────────────▼──────────────────────────────────────────────┐
│  LAYER 4 — Feature Services & Hooks                                         │
│                                                                             │
│  features/auth/hooks/use-auth.ts                                            │
│  features/auth/services/auth.service.ts                                     │
│  features/auth/server/token-refresh.ts          ◄── hotspot (8 dependents) │
│  features/assessment/services/assessment.service.ts                         │
│  features/assessment/services/assessment.client.ts                          │
│  features/learning/services/learning-path.service.ts                        │
│  features/learning/services/learning.client.ts                              │
│  features/syllabus/services/syllabus.service.ts                             │
│  features/syllabus/services/syllabus.client.ts                              │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │ imports
┌──────────────────────────────▼──────────────────────────────────────────────┐
│  LAYER 3 — Shared UI, Stores & Utilities                                    │
│                                                                             │
│  components/ui/button.tsx                                                   │
│  components/ui/input.tsx                                                    │
│  components/ui/label.tsx                                                    │
│  components/ui/toast-message.tsx         (no internal deps)                 │
│  components/ui/nav-pending-indicator.tsx (no internal deps)                 │
│  components/ui/route-loading-robot.tsx   (no internal deps)                 │
│  stores/auth.store.ts                                                       │
│  lib/api/client.ts                      ◄── hotspot (6 dependents)         │
│  features/auth/utils/jwt-profile.ts      (no internal deps)                 │
│  features/auth/schemas/login.schema.ts   (no internal deps)                 │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │ imports
┌──────────────────────────────▼──────────────────────────────────────────────┐
│  LAYER 2 — Type Definitions                                                 │
│                                                                             │
│  features/auth/types/auth.types.ts                                          │
│  features/assessment/types/assessment.types.ts                              │
│  features/learning/types/learning.types.ts                                  │
│  features/syllabus/types/syllabus.types.ts  ◄── hotspot (11 dependents)    │
│  types/api.types.ts                                                         │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │ imports
┌──────────────────────────────▼──────────────────────────────────────────────┐
│  LAYER 1 — Leaf Nodes (no internal imports)                                 │
│                                                                             │
│  lib/utils/cn.ts                                                            │
│  features/syllabus/data/syllabus.mock.ts                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Detailed Edge List

Each row is `importer → imported`. Only `@/` internal edges.

### App Root & Layout

| Importer | Imports |
|----------|---------|
| `app/layout.tsx` | `components/ui/toast-message` |
| `app/providers.tsx` | _(external only — @tanstack/react-query)_ |
| `app/page.tsx` | `features/auth/components/login-form` |

### Pages — (languages)

| Importer | Imports |
|----------|---------|
| `app/(languages)/languages/page.tsx` | `components/ui/nav-pending-indicator`, `features/auth/components/logout-button` |

### Pages — (syllabus)

| Importer | Imports |
|----------|---------|
| `app/(syllabus)/syllabi/page.tsx` | `components/ui/nav-pending-indicator`, `features/auth/components/logout-button`, `features/syllabus/services/syllabus.client`, `features/syllabus/types/syllabus.types` |
| `app/(syllabus)/modules/page.tsx` | `components/ui/nav-pending-indicator`, `features/auth/components/logout-button`, `features/syllabus/services/syllabus.client`, `features/syllabus/types/syllabus.types` |
| `app/(syllabus)/*/loading.tsx` | `components/ui/route-loading-robot` |

### Pages — (assessment)

| Importer | Imports |
|----------|---------|
| `app/(assessment)/assessment/page.tsx` | `features/assessment/components/assessment-chat`, `features/assessment/services/assessment.client`, `features/syllabus/services/syllabus.client`, `features/syllabus/types/syllabus.types` |
| `app/(assessment)/grade/page.tsx` | `features/assessment/components/assessment-grade-result`, `features/syllabus/services/syllabus.client`, `features/syllabus/types/syllabus.types` |
| `app/(assessment)/*/loading.tsx` | `components/ui/route-loading-robot` |

### Pages — (learning)

| Importer | Imports |
|----------|---------|
| `app/(learning)/learning-path/page.tsx` | `components/ui/nav-pending-indicator`, `features/learning/services/learning.client`, `features/syllabus/services/syllabus.client`, `features/syllabus/types/syllabus.types` |
| `app/(learning)/learn/page.tsx` | `components/ui/route-loading-robot`, `features/learning/components/learning-chat`, `features/learning/services/learning.client`, `features/syllabus/services/syllabus.client`, `features/syllabus/types/syllabus.types` |
| `app/(learning)/*/loading.tsx` | `components/ui/route-loading-robot` |

### API Route Handlers — Auth

| Importer | Imports |
|----------|---------|
| `app/api/auth/login/route.ts` | `features/auth/server/token-refresh`, `features/auth/types/auth.types` |
| `app/api/auth/logout/route.ts` | _(none)_ |
| `app/api/auth/me/route.ts` | `features/auth/types/auth.types` |
| `app/api/auth/refresh-token/route.ts` | `features/auth/server/token-refresh` |

### API Route Handlers — Syllabus

| Importer | Imports |
|----------|---------|
| `app/api/syllabus/route.ts` | `features/syllabus/services/syllabus.service`, `features/syllabus/types/syllabus.types` |

### API Route Handlers — Assessment

| Importer | Imports |
|----------|---------|
| `app/api/assessment/start/route.ts` | `features/assessment/services/assessment.service`, `features/assessment/types/assessment.types` |
| `app/api/assessment/chat/route.ts` | `features/assessment/types/assessment.types`, `features/auth/server/token-refresh` |
| `app/api/assessment/speech/stt/route.ts` | `features/auth/types/auth.types`, `features/auth/server/token-refresh` |
| `app/api/assessment/speech/tts/route.ts` | `features/auth/server/token-refresh` |

### API Route Handlers — Learning

| Importer | Imports |
|----------|---------|
| `app/api/learning/generate/route.ts` | `features/learning/services/learning-path.service`, `features/syllabus/types/syllabus.types` |
| `app/api/learning/start/route.ts` | `features/learning/services/learning-path.service`, `features/learning/types/learning.types` |
| `app/api/learning/chat/route.ts` | `features/auth/server/token-refresh`, `features/learning/types/learning.types` |
| `app/api/learning/speech/stt/route.ts` | `features/auth/server/token-refresh` |
| `app/api/learning/speech/tts/route.ts` | `features/auth/server/token-refresh` |

### Feature Components

| Importer | Imports |
|----------|---------|
| `features/auth/components/login-form.tsx` | `components/ui/button`, `components/ui/input`, `components/ui/label`, `features/auth/hooks/use-auth`, `features/auth/schemas/login.schema` |
| `features/auth/components/logout-button.tsx` | `features/auth/hooks/use-auth` |
| `features/assessment/components/assessment-chat.tsx` | `features/auth/utils/jwt-profile`, `features/assessment/types/assessment.types`, `features/syllabus/types/syllabus.types`, `lib/api/client` |
| `features/assessment/components/assessment-grade-result.tsx` | `components/ui/nav-pending-indicator`, `features/syllabus/types/syllabus.types` |
| `features/learning/components/learning-chat.tsx` | `features/auth/utils/jwt-profile`, `lib/api/client`, `features/learning/types/learning.types`, `features/syllabus/types/syllabus.types` |

### Feature Services & Hooks

| Importer | Imports |
|----------|---------|
| `features/auth/hooks/use-auth.ts` | `stores/auth.store`, `features/auth/services/auth.service`, `features/auth/types/auth.types` |
| `features/auth/services/auth.service.ts` | `lib/api/client`, `features/auth/types/auth.types` |
| `features/auth/server/token-refresh.ts` | `features/auth/types/auth.types` |
| `features/assessment/services/assessment.service.ts` | `features/assessment/types/assessment.types` |
| `features/assessment/services/assessment.client.ts` | `lib/api/client`, `features/assessment/types/assessment.types` |
| `features/learning/services/learning-path.service.ts` | `features/learning/types/learning.types`, `features/syllabus/types/syllabus.types` |
| `features/learning/services/learning.client.ts` | `lib/api/client`, `features/learning/types/learning.types`, `features/syllabus/types/syllabus.types` |
| `features/syllabus/services/syllabus.service.ts` | `features/syllabus/data/syllabus.mock`, `features/syllabus/types/syllabus.types` |
| `features/syllabus/services/syllabus.client.ts` | `lib/api/client`, `features/syllabus/types/syllabus.types` |

### Shared UI & Stores

| Importer | Imports |
|----------|---------|
| `components/ui/button.tsx` | `lib/utils/cn` |
| `components/ui/input.tsx` | `lib/utils/cn` |
| `components/ui/label.tsx` | `lib/utils/cn` |
| `stores/auth.store.ts` | `features/auth/types/auth.types` |

---

## 3. Important Folders

```
src/
│
├── app/                    ← Next.js App Router root
│   ├── (assessment)/       ← Route group: assessment + grade pages
│   ├── (languages)/        ← Route group: language picker
│   ├── (learning)/         ← Route group: learning-path + learn pages
│   ├── (syllabus)/         ← Route group: syllabi + modules pages
│   └── api/                ← BFF layer: all Next.js Route Handlers
│       ├── auth/           ← Cookie-managed auth endpoints
│       ├── assessment/     ← AI assessment proxy endpoints
│       ├── learning/       ← AI learning proxy endpoints
│       └── syllabus/       ← Syllabus catalog endpoint
│
├── components/
│   └── ui/                 ← Headless design-system primitives
│                             Button, Input, Label, Toast,
│                             NavPendingIndicator, RouteLoadingRobot
│
├── features/               ← Vertical feature slices
│   ├── auth/               ← Most cross-cutting: hooks, store, token-refresh util
│   │   ├── components/     ← LoginForm, LogoutButton
│   │   ├── hooks/          ← useAuth (login + logout mutations)
│   │   ├── schemas/        ← Zod login schema
│   │   ├── server/         ← token-refresh.ts (server-only, used by 8 route handlers)
│   │   ├── services/       ← auth.service.ts (client-side), no server service
│   │   ├── types/          ← User, LoginCredentials, LoginTokenData, ...
│   │   └── utils/          ← jwt-profile.ts (client-side JWT decode for avatar initials)
│   │
│   ├── assessment/         ← CEFR assessment feature
│   │   ├── components/     ← AssessmentChat (STT/TTS chat), AssessmentGradeResult
│   │   ├── services/       ← assessment.service.ts (server), assessment.client.ts (client)
│   │   └── types/          ← AssessmentResult, StartAssessmentData, ...
│   │
│   ├── learning/           ← AI learning feature
│   │   ├── components/     ← LearningChat (STT/TTS chat)
│   │   ├── services/       ← learning-path.service.ts (server), learning.client.ts (client)
│   │   └── types/          ← LearningPath, LearningPathItem, StartLearningChatData, ...
│   │
│   └── syllabus/           ← Syllabus catalog feature
│       ├── data/           ← syllabus.mock.ts (English offline fallback)
│       ├── services/       ← syllabus.service.ts (server), syllabus.client.ts (client)
│       └── types/          ← SyllabusCatalog, SyllabusUnit, SyllabusModule, SyllabusLanguage
│
├── lib/
│   ├── api/client.ts       ← Central Axios wrapper for all client-side HTTP calls
│   └── utils/cn.ts         ← clsx + tailwind-merge utility
│
├── stores/
│   └── auth.store.ts       ← Zustand store (isAuthenticated, user) → localStorage
│
├── types/
│   └── api.types.ts        ← Shared ApiResponse<T>, ApiError
│
└── proxy.ts                ← Next.js middleware (route protection)
```

---

## 4. Important Classes / Modules

There are no ES6 classes. The codebase uses functions and interfaces. The "important modules" — by dependency count and criticality — are:

### `features/auth/server/token-refresh.ts`
**Most depended-on server module.** Consumed by 8 route handlers.
- `setAuthCookies(response, tokens)` — writes `auth-token` and `refresh-token` as httpOnly cookies
- `refreshAuthToken(refreshToken)` — calls external `auth/refresh-token` endpoint
- `fetchWithAuthRefresh({ apiBaseUrl, endpoint, init, request })` — makes an authenticated `fetch`, handles 401 by refreshing and retrying
- `createApiUrl(endpoint, baseUrl)` — safe URL construction

### `lib/api/client.ts`
**Central client-side HTTP layer.** Consumed by 6 feature modules.
- `axiosClient` — base Axios instance
- `apiClient.get/post/put/delete` — typed wrappers, auto-resolve endpoint against `NEXT_PUBLIC_API_URL` or `/api/*`
- `createRequestUrl(endpoint)` — routing logic (absolute / BFF / external)
- `getErrorMessage(error)` — normalises Axios errors to string messages

### `features/syllabus/types/syllabus.types.ts`
**Most widely shared type file.** Imported by 11 modules.
Key types:
- `SyllabusLanguage = 'english' | 'arabic'` — the only language discriminant in the app
- `SyllabusCatalog` — top-level container for the syllabus tree
- `SyllabusUnit` — groups `SyllabusModule[]`
- `SyllabusModule` — leaf item, carries `item_id`, `module_title`, `topics[]`

### `features/syllabus/services/syllabus.service.ts`
**Most complex module.** Implements the full normalization pipeline for the flexible backend API:
- `getSyllabus({ language })` — fetches syllabus catalog, falls back to mock
- `getSyllabusModules({ syllabusId })` — fetches modules for a single unit
- `normalizeApiSyllabus()` / `normalizeApiModules()` — extensive field-aliasing to handle varying API shapes

### `features/learning/services/learning-path.service.ts`
**Server-side AI orchestration.** Called only from Route Handlers.
- `generateLearningPath(module, options)` — calls external `learning/generate`, normalises to `LearningPath`
- `startLearningChat(params)` — calls external `learning/start`, returns initial AI message
- `serializeLearningPathForApi(learningPath)` — converts internal `LearningPath` to the API's `GenerateLearningPathApiData` shape for submission

### `stores/auth.store.ts`
**Single source of truth for auth session** (client-side).
- `isAuthenticated: boolean` — written on login, cleared on logout
- `user: User | null` — always `null` in the current login flow (bug)
- Persisted to `localStorage` as `auth-storage`

---

## 5. Important Services

Each feature has a **server service** (called from Route Handlers) and a **client service** (called from React components via Axios → BFF).

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  CLIENT SERVICES (run in browser, call /api/* via Axios)                    │
├──────────────────────────┬──────────────────────────────────────────────────┤
│  syllabus.client.ts      │  getSyllabusClient(language)                     │
│  assessment.client.ts    │  startAssessmentClient(moduleId)                 │
│  learning.client.ts      │  generateLearningPathClient(module, level)       │
│                          │  startLearningChatClient(params)                 │
│                          │  serializeLearningPathForApi(path)               │
│  auth.service.ts         │  loginService(credentials)   ← also calls ext.  │
│                          │  logoutService()                                 │
│                          │  getMeService()                                  │
└──────────────────────────┴──────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  SERVER SERVICES (run in Route Handlers, use next/headers + fetch)          │
├──────────────────────────┬──────────────────────────────────────────────────┤
│  syllabus.service.ts     │  getSyllabus({ language })                       │
│                          │  getSyllabusModules({ syllabusId, language })    │
│  assessment.service.ts   │  startAssessment({ moduleId })                   │
│  learning-path.service.ts│  generateLearningPath(module, options)           │
│                          │  startLearningChat(params)                       │
│  token-refresh.ts        │  fetchWithAuthRefresh(params)     ← central util │
│                          │  refreshAuthToken(refreshToken)                  │
│                          │  setAuthCookies(response, tokens)                │
└──────────────────────────┴──────────────────────────────────────────────────┘
```

---

## 6. API Flow

### Route Handler Inventory

| Route | Method | Server service called | External endpoint hit |
|-------|--------|-----------------------|-----------------------|
| `/api/auth/login` | POST | `setAuthCookies()` | `{API}/auth/login` |
| `/api/auth/logout` | POST | — (just deletes cookies) | — |
| `/api/auth/me` | GET | MOCK only | — |
| `/api/auth/refresh-token` | POST | `refreshAuthToken()` | `{API}/auth/refresh-token` |
| `/api/syllabus` | GET | `getSyllabus()` | `{API}/syllabi` + `{API}/syllabi/:id/modules` |
| `/api/assessment/start` | POST | `startAssessment()` | `{API}/assessment/start` |
| `/api/assessment/chat` | POST | `fetchWithAuthRefresh()` | `{API}/assessment/chat` |
| `/api/assessment/speech/stt` | POST | `fetchWithAuthRefresh()` | `{API}/assessment/speech/stt` |
| `/api/assessment/speech/tts` | POST | `fetchWithAuthRefresh()` | `{API}/assessment/speech/tts` |
| `/api/learning/generate` | POST | `generateLearningPath()` | `{API}/learning/generate` |
| `/api/learning/start` | POST | `startLearningChat()` | `{API}/learning/start` |
| `/api/learning/chat` | POST | `fetchWithAuthRefresh()` | `{API}/learning/chat` |
| `/api/learning/speech/stt` | POST | `fetchWithAuthRefresh()` | `{API}/learning/speech/stt` |
| `/api/learning/speech/tts` | POST | `fetchWithAuthRefresh()` | `{API}/learning/speech/tts` |

`{API}` = `process.env.NEXT_PUBLIC_API_URL`

### Cross-Feature Flow: Assessment → Grade → Learning Path

```
/modules
  └─ User clicks "Start assessment"
       │
       ▼
/assessment?language=&unit=&module=
  ├─ React Query: getSyllabusClient()    → GET /api/syllabus
  ├─ React Query: startAssessmentClient()→ POST /api/assessment/start
  │                                        → assessment.service.ts
  │                                          → fetch({API}/assessment/start)
  └─ Renders AssessmentChat
       ├─ Voice input → POST /api/assessment/speech/stt  → {API}/assessment/speech/stt
       ├─ Chat send   → POST /api/assessment/chat        → {API}/assessment/chat
       ├─ Voice out   → POST /api/assessment/speech/tts  → {API}/assessment/speech/tts
       └─ On result received → sessionStorage.setItem(result) → navigate to /grade
            │
            ▼
       /grade?language=&unit=&module=
         └─ AssessmentGradeResult reads sessionStorage
              └─ "Start learning" link → /learning-path?...&level=B1

/learning-path?language=&unit=&module=&level=
  ├─ React Query: getSyllabusClient()         → GET /api/syllabus
  ├─ React Query: generateLearningPathClient()→ POST /api/learning/generate
  │                                             → learning-path.service.ts
  │                                               → fetch({API}/learning/generate)
  └─ User picks a step → /learn?...&path=&step=

/learn?language=&unit=&module=&level=&path=&step=
  ├─ React Query: getSyllabusClient()       → GET /api/syllabus  (cache hit)
  ├─ React Query: generateLearningPathClient() → POST /api/learning/generate (cache hit)
  ├─ React Query: startLearningChatClient() → POST /api/learning/start
  │                                           → learning-path.service.ts
  │                                             → fetch({API}/learning/start)
  └─ Renders LearningChat
       ├─ Voice input → POST /api/learning/speech/stt  → {API}/learning/speech/stt
       ├─ Chat send   → POST /api/learning/chat        → {API}/learning/chat
       └─ Voice out   → POST /api/learning/speech/tts  → {API}/learning/speech/tts
```

---

## 7. Request Lifecycle

### Pattern A — Standard BFF Call with Token Refresh
Used by: all `/api/assessment/` and `/api/learning/` chat + speech routes.

```
Browser                  Next.js Server              External Backend
   │                          │                             │
   │ POST /api/learning/chat  │                             │
   │ { learning_path_step_id, │                             │
   │   user_text }            │                             │
   │ [cookies auto-attached]  │                             │
   ├─────────────────────────►│                             │
   │                          │ fetchWithAuthRefresh()      │
   │                          │  read auth-token cookie     │
   │                          │  POST {API}/learning/chat   │
   │                          │  Bearer: <access_token>     │
   │                          ├────────────────────────────►│
   │                          │                             │
   │                          │    ◄── 200 { reply, ... } ──┤
   │                          │                             │
   │    200 { success, data } │                             │
   │◄─────────────────────────┤                             │
   │                          │                             │

──── IF external returns 401 ────────────────────────────────────────────────

   │                          │    ◄── 401 Unauthorized ────┤
   │                          │                             │
   │                          │ refreshAuthToken()          │
   │                          │  POST {API}/auth/refresh-token
   │                          │  { refresh_token }          │
   │                          ├────────────────────────────►│
   │                          │                             │
   │                          │    ◄── 200 { new tokens } ──┤
   │                          │                             │
   │                          │ retry original request      │
   │                          │  POST {API}/learning/chat   │
   │                          │  Bearer: <new_access_token> │
   │                          ├────────────────────────────►│
   │                          │                             │
   │                          │    ◄── 200 { reply, ... } ──┤
   │                          │                             │
   │                          │ setAuthCookies(response,    │
   │                          │   newTokens)                │
   │  200 + Set-Cookie headers│                             │
   │◄─────────────────────────┤                             │
```

### Pattern B — Server Service Call (no token refresh loop)
Used by: `/api/syllabus`, `/api/assessment/start`, `/api/learning/generate`, `/api/learning/start`.

```
Browser                  Next.js Server              External Backend
   │                          │                             │
   │ POST /api/learning/       │                             │
   │   generate               │                             │
   │ { module, level }        │                             │
   ├─────────────────────────►│                             │
   │                          │ generateLearningPath()      │
   │                          │  await cookies() → token    │
   │                          │  POST {API}/learning/generate
   │                          │  Bearer: <token>            │
   │                          ├────────────────────────────►│
   │                          │                             │
   │                          │    ◄── 200 { steps, ... } ──┤
   │                          │                             │
   │                          │ normalizeApiLearningPath()  │
   │  200 { success, data }   │                             │
   │◄─────────────────────────┤                             │

──── IF NEXT_PUBLIC_API_URL is not set ──────────────────────────────────────

   │                          │                             │
   │                          │ createFallbackLearningPath()│
   │                          │  (deterministic mock)       │
   │  200 { success, data }   │                             │
   │◄─────────────────────────┤                             │
```

### Pattern C — Login Flow (direct browser call to external API)
This is the **inconsistent** path — `loginService` bypasses the BFF.

```
Browser                  Next.js Server              External Backend
   │                          │                             │
   │  (LoginForm submits)      │                             │
   │                          │                             │
   │  loginService():          │                             │
   │  POST {NEXT_PUBLIC_API_URL}/auth/login                  │
   │  { email, password }      │                             │
   ├─────────────────────────────────────────────────────── ►│
   │                           │                             │
   │◄────────────────── 200 { access_token, refresh_token } ─┤
   │                           │                             │
   │  document.cookie =        │                             │
   │    "auth-token=..."       │                             │
   │    (NOT httpOnly)         │                             │
   │                           │                             │
   │  Zustand.setAuthenticated()                             │
   │  router.push('/languages')                              │

─── Contrast: BFF login path (POST /api/auth/login) ─────────────────────────

   │  POST /api/auth/login    │                             │
   │  { email, password }     │                             │
   ├─────────────────────────►│                             │
   │                          │  POST {API}/auth/login      │
   │                          ├────────────────────────────►│
   │                          │    ◄── 200 { tokens } ──────┤
   │                          │  setAuthCookies(response)   │
   │  200 + Set-Cookie        │  (httpOnly cookies)         │
   │◄─────────────────────────┤                             │
```

### Pattern D — Middleware Guard (Edge runtime, before every page render)

```
Browser                 Edge Middleware (proxy.ts)        Next.js Page
   │                           │                              │
   │  GET /learn?...           │                              │
   ├──────────────────────────►│                              │
   │                           │ check cookies.get('auth-token')
   │                           │                              │
   │         ┌─ token present? ─No──► redirect(/) ───────────┤
   │         │                 │                              │
   │         └─ Yes            │                              │
   │                           │  NextResponse.next()         │
   │                           ├─────────────────────────────►│
   │                           │                              │ render page
   │◄──────────────────────────────────── 200 HTML ───────────┤
```

### Pattern E — Speech (STT/TTS) Lifecycle

```
Browser (AssessmentChat / LearningChat)         Next.js API        External Backend
   │                                                 │                    │
   │  [user taps microphone]                         │                    │
   │  MediaRecorder records audio/webm               │                    │
   │  [user taps stop]                               │                    │
   │                                                 │                    │
   │  POST /api/assessment/speech/stt                │                    │
   │  body: raw audio Blob                           │                    │
   │  Content-Type: audio/webm                       │                    │
   ├────────────────────────────────────────────────►│                    │
   │                                                 │ fetchWithAuthRefresh()
   │                                                 │ POST {API}/assessment/speech/stt
   │                                                 ├───────────────────►│
   │                                                 │    ◄── { text } ───┤
   │  200 { success, data: { text } }                │                    │
   │◄────────────────────────────────────────────────┤                    │
   │                                                 │                    │
   │  [populate textarea with transcribed text]      │                    │
   │  [user submits chat]                            │                    │
   │                                                 │                    │
   │  POST /api/assessment/chat                      │                    │
   │  { module_id, user_text }                       │                    │
   ├────────────────────────────────────────────────►│                    │
   │                                                 │  → {API}/assessment/chat
   │  200 { reply, result? }                         │                    │
   │◄────────────────────────────────────────────────┤                    │
   │                                                 │                    │
   │  [render AI reply in chat]                      │                    │
   │                                                 │                    │
   │  POST /api/assessment/speech/tts                │                    │
   │  { user_text: reply }                           │                    │
   ├────────────────────────────────────────────────►│                    │
   │                                                 │  → {API}/assessment/speech/tts
   │  200 body: audio stream                         │                    │
   │  Content-Type: audio/mpeg                       │                    │
   │◄────────────────────────────────────────────────┤                    │
   │                                                 │                    │
   │  new Audio(URL.createObjectURL(blob)).play()    │                    │
```

---

## 8. Hotspot Summary

| Module | Role | Dependents |
|--------|------|-----------|
| `features/auth/server/token-refresh.ts` | Manages access tokens, refresh, cookie writes on all authenticated API routes | 8 route handlers |
| `features/syllabus/types/syllabus.types.ts` | Shared domain types (`SyllabusLanguage`, `SyllabusCatalog`, `SyllabusModule`) | 11 modules |
| `lib/api/client.ts` | All client-side HTTP calls go through here | 6 feature modules + 2 chat components |
| `features/auth/types/auth.types.ts` | JWT token types, User shape | 5 modules |
| `features/syllabus/services/syllabus.client.ts` | Syllabus data fetch used by every page that needs context | 4 pages |
| `components/ui/route-loading-robot.tsx` | Loading skeleton for 6 routes | 6 `loading.tsx` files |

### Unusual Cross-Feature Dependencies (worth knowing)

1. **`assessment-chat` and `learning-chat` → `features/auth/utils/jwt-profile`**  
   Both chat components decode the JWT client-side to display the user's initials as an avatar. This is the only direct coupling between the chat feature components and the auth feature's utility layer.

2. **`assessment-chat` and `learning-chat` → `lib/api/client` directly**  
   Both chat components bypass their feature's `.client.ts` files and call `apiClient` directly for their chat and STT/TTS calls. This means the chat/STT/TTS request logic lives in the component, not in the service layer — inconsistent with how `assessment.client.ts` and `learning.client.ts` are structured.

3. **`learning/services` → `syllabus/types`**  
   `learning-path.service.ts` and `learning.client.ts` import `SyllabusModule` from the syllabus feature. This is a legitimate cross-feature dependency (learning paths are built from syllabus modules) but makes the learning feature unable to compile without the syllabus types.

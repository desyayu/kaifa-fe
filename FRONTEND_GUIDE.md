# Frontend Guide — Kaifa

> A practical reference for engineers working on the UI layer.

---

## 1. Routing

Kaifa uses **Next.js 16 App Router** with file-system routing under `src/app/`.

### Route Groups
Parenthesised folder names create **route groups** — they are invisible in the URL but allow separate layout trees:

| Folder | URL prefix | Purpose |
|--------|------------|---------|
| `(languages)/languages/` | `/languages` | Language selection after login |
| `(syllabus)/syllabi/` | `/syllabi` | Syllabus catalog |
| `(syllabus)/modules/` | `/modules` | Module list within a unit |
| `(assessment)/assessment/` | `/assessment` | AI chat assessment session |
| `(assessment)/grade/` | `/grade` | Assessment result display |
| `(learning)/learning-path/` | `/learning-path` | Step list for a learning path |
| `(learning)/learn/` | `/learn` | Active AI learning chat |

Route groups exist purely for code organisation — they share no special layout today. Each group could have its own `layout.tsx` if needed.

### URL Parameters
All pages use **search params** (not dynamic segments) to carry context. There are no `[slug]` folders. Typical URL chain:

```
/languages
  → /syllabi?language=english
    → /modules?language=english&unit=unit-9-1
      → /assessment?language=english&unit=unit-9-1&module=modul-9-1-1
        → /grade?language=english&unit=unit-9-1&module=modul-9-1-1
          → /learning-path?language=english&unit=unit-9-1&module=modul-9-1-1&level=B1
            → /learn?language=english&unit=unit-9-1&module=modul-9-1-1&level=B1&path=path-1&step=1
```

Every page reads params via `useSearchParams()` and derives the required data from them through React Query.

### Loading States
Each route that makes async calls has a `loading.tsx` sibling file which renders a skeleton while the page suspends:

| Route | Loading file |
|-------|-------------|
| `/assessment` | `src/app/(assessment)/assessment/loading.tsx` |
| `/grade` | `src/app/(assessment)/grade/loading.tsx` |
| `/learn` | `src/app/(learning)/learn/loading.tsx` |
| `/learning-path` | `src/app/(learning)/learning-path/loading.tsx` |
| `/modules` | `src/app/(syllabus)/modules/loading.tsx` |
| `/syllabi` | `src/app/(syllabus)/syllabi/loading.tsx` |

---

## 2. Layouts

### Root Layout — `src/app/layout.tsx`
The single layout wrapping the entire app. It:
- Loads Geist Sans and Geist Mono from Google Fonts
- Sets `<html lang="id">` (Indonesian)
- Wraps children in `<AppProviders>` and `<ToastMessage>`
- Wraps children in `<Suspense>` for async-compatible rendering

### AppProviders — `src/app/providers.tsx`
Client component that initialises a single React Query `QueryClient` with:
- `staleTime: 30_000` (30 s)
- `refetchOnWindowFocus: false`
- `retry: 1` for queries, `retry: 0` for mutations

No other context providers exist. Zustand stores are accessed directly — they don't need a provider.

There are no per-route-group layouts. All pages render the full `<main>` scaffold directly inside their `page.tsx`.

---

## 3. Pages

### `/` — Login (`src/app/page.tsx`)
- Client component (`'use client'`)
- Renders a two-column card: decorative left panel + `<LoginForm>` on the right
- Authenticated users are redirected to `/languages` by the middleware before reaching this page

### `/languages` — Language selection (`src/app/(languages)/languages/page.tsx`)
- Client component
- Static list of two languages (English, Arabic) hard-coded in the file
- Each card links to `/syllabi?language={language}`
- Shows `<LogoutButton>`

### `/syllabi` — Syllabus catalog (`src/app/(syllabus)/syllabi/page.tsx`)
- Client component
- Reads `?language=` from search params
- Fetches `SyllabusCatalog` via React Query (`syllabusQueryKeys.catalog`)
- Renders a grid of `SyllabusUnit` cards; each links to `/modules?language=…&unit={unit_id}`
- Falls back to a "not available" message if the catalog is null

### `/modules` — Module list (`src/app/(syllabus)/modules/page.tsx`)
- Client component
- Reads `?language=` and `?unit=` from search params
- Re-uses the cached syllabus from React Query; no new fetch
- Renders `SyllabusModule` cards; each links to `/assessment?…&module={item_id}`

### `/assessment` — AI chat assessment (`src/app/(assessment)/assessment/page.tsx`)
- Client component
- Reads `?language=`, `?unit=`, `?module=` from search params
- Fetches syllabus (cached) + starts assessment session via React Query
- Renders `<AssessmentChat>` with initial AI reply and metadata sidebar (desktop only)
- On assessment start failure, shows an inline error state

### `/grade` — Assessment result (`src/app/(assessment)/grade/page.tsx`)
- Client component
- Reads `?language=`, `?unit=`, `?module=` from search params
- Renders `<AssessmentGradeResult>` which reads from `sessionStorage`
- Shows "result not available" if no stored result is found

### `/learning-path` — Learning path steps (`src/app/(learning)/learning-path/page.tsx`)
- Client component
- Reads `?language=`, `?unit=`, `?module=`, `?level=` from search params
- Fetches syllabus (cached) + generates learning path via React Query
- Renders an ordered list of learning steps; each links to `/learn?…&path={id}&step={order}`

### `/learn` — AI learning chat (`src/app/(learning)/learn/page.tsx`)
- Client component
- Reads `?language=`, `?unit=`, `?module=`, `?level=`, `?path=`, `?step=` from search params
- Three sequential queries: syllabus → learning path → start chat session
- Renders `<LearningChat>` with the initial AI message and metadata sidebar (desktop only)

---

## 4. Components

### Shared UI — `src/components/ui/`

#### `Button` (`button.tsx`)
Polymorphic button with `variant` and `size` props. Renders a spinning loader when `isLoading={true}`. Extends `ButtonHTMLAttributes`. Uses `cn()` for class merging.

```tsx
<Button variant="primary" size="lg" isLoading={isPending}>Masuk</Button>
```

Variants: `primary` | `secondary` | `ghost` | `danger`  
Sizes: `sm` | `md` | `lg`

#### `Input` (`input.tsx`)
Extends `InputHTMLAttributes`. Accepts an `error` prop to render an inline error message below the field.

#### `Label` (`label.tsx`)
Extends `LabelHTMLAttributes`. Accepts `required` prop to append a visual asterisk.

#### `ToastMessage` (`toast-message.tsx`)
Global toast rendered once in `layout.tsx`. Listens to the `kaifa-toast-message` CustomEvent on `window`. Auto-dismisses after 3.5 s.

Trigger from anywhere:
```ts
import { queueToastMessage } from '@/components/ui/toast-message';
queueToastMessage('Copied to clipboard');
```

#### `NavPendingIndicator` (`nav-pending-indicator.tsx`)
Inline spinner shown on `<Link>` elements during navigation. Uses `useFormStatus` or a similar mechanism to detect pending transitions.

#### `RouteLoadingRobot` (`route-loading-robot.tsx`)
Full-screen loading state with an animated robot illustration. Used on the `/learn` page while the chat session loads.

---

### Feature Components

#### `AssessmentChat` — `src/features/assessment/components/assessment-chat.tsx`
Full-page interactive chat for language assessment. Key capabilities:
- Renders a scrollable message list (`ChatMessage[]`)
- Text input + send button
- **Voice input**: Records via `MediaRecorder` (webm/opus), POSTs audio blob to `/api/assessment/speech/stt` for transcription
- **Voice output**: `<audio>` element auto-plays TTS for each AI reply via `/api/assessment/speech/tts`
- Saves assessment result to `sessionStorage` when the AI returns a `result` object
- On result received, navigates to `/grade`

#### `AssessmentGradeResult` — `src/features/assessment/components/assessment-grade-result.tsx`
Reads and displays the stored assessment result from `sessionStorage`. Normalizes many possible field names defensively. Shows CEFR level badge, score, summary, strengths/areas, and a "Start learning" link to `/learning-path`.

#### `LearningChat` — `src/features/learning/components/learning-chat.tsx`
Full-page interactive chat for guided learning sessions. Mirrors `AssessmentChat` in structure with the same STT/TTS pattern. Sends messages to `/api/learning/chat` with `learning_path_step_id` and `user_text`.

---

## 5. State Management

### Zustand — Auth Store (`src/stores/auth.store.ts`)

```ts
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  setAuthenticated: () => void;
  clearAuth: () => void;
}
```

Persisted to `localStorage` under key `auth-storage`.

- `setAuthenticated()` is called on successful login — marks the session as authenticated
- `setUser()` is defined but **never called** in the current login flow — `user` remains `null`
- `clearAuth()` is called on logout — resets both fields

Access in components:
```ts
const { isAuthenticated, user } = useAuthStore();
```

### TanStack React Query
Used for all async server state (syllabus, assessment start, learning path, chat session).

Query keys:
```ts
syllabusQueryKeys.catalog(language)          // ['syllabus', 'english']
learningQueryKeys.path(moduleId, level)       // ['learning-path', id, level]
learningQueryKeys.session(stepId, stepOrder)  // ['learning-session', id, order]
['assessment-start', moduleId]
['auth']
```

The React Query client is **not persisted** — data is re-fetched on page reload. `staleTime: 30_000` means cached data is reused within 30 seconds of the first fetch.

### sessionStorage (manual)
Used only for assessment results. Keys:
- `kaifa:assessment-result:{moduleId}` — result for a specific module
- `kaifa:assessment-result:latest` — always the most recent result

Written by `AssessmentChat` after receiving a result. Read by `AssessmentGradeResult` via `useSyncExternalStore`.

---

## 6. API Calls

### Client-side HTTP Client — `src/lib/api/client.ts`

A thin Axios wrapper. All client components call this to reach the Next.js BFF (`/api/*`).

```ts
apiClient.get<T>(endpoint, { params? })
apiClient.post<T>(endpoint, body, { params? })
apiClient.put<T>(endpoint, body)
apiClient.delete<T>(endpoint)
```

Endpoint resolution:
- If endpoint starts with `https?://` → used as-is
- If endpoint starts with `/api/` → resolved against `window.location.origin`
- Otherwise → resolved against `NEXT_PUBLIC_API_URL`

Errors are normalised: Axios errors with a `{ message }` response body return that message; network errors return `'Terjadi kesalahan jaringan'`.

### Server-side Fetch
API route handlers and server-side services use native `fetch()` directly to call the external backend. All pass `cache: 'no-store'` to prevent stale data. Authentication is attached via `fetchWithAuthRefresh()`.

### Data Flow Summary

```
React Component
  → apiClient.post('/api/learning/chat', body)   [Axios, browser]
    → Next.js Route Handler (/api/learning/chat/route.ts)
      → fetchWithAuthRefresh({ endpoint: 'learning/chat', ... })  [fetch, server]
        → External Backend API
```

---

## 7. Authentication

### Login

1. `LoginForm` calls `useAuth().login(credentials)`
2. `useAuth` calls `loginService(credentials)` via TanStack Query mutation
3. `loginService` POSTs to the **external API directly** (`${NEXT_PUBLIC_API_URL}/auth/login`)
4. On success, sets `auth-token` and `refresh-token` cookies via `document.cookie`
5. `setAuthenticated()` updates Zustand
6. React Query invalidates `['auth']` queries
7. Router pushes to `/languages`

> Note: There is a parallel BFF login route at `/api/auth/login` that sets httpOnly cookies. However, `loginService` bypasses the BFF and calls the external API directly from the browser, setting non-httpOnly cookies. These two paths are inconsistent — see Technical Debt in `PROJECT_OVERVIEW.md`.

### Logout

1. `LogoutButton` calls `useAuth().logout()`
2. `logoutService` POSTs to `/api/auth/logout`
3. BFF deletes both cookies
4. `clearAuth()` clears Zustand
5. React Query cache is cleared
6. Router pushes to `/`

### Token Refresh
Handled transparently by `fetchWithAuthRefresh()` in `src/features/auth/server/token-refresh.ts`. Only runs on the server (inside Route Handlers and server-side services). The browser never sees a 401.

### Getting Current User
`getMeService()` calls `/api/auth/me`, which is currently **mocked** and only works for the two hardcoded demo users. The user object is not populated in Zustand after login.

---

## 8. Forms

Only one form exists: the login form.

### Login Form — `src/features/auth/components/login-form.tsx`

**Libraries**: React Hook Form 7 + Zod 4 via `@hookform/resolvers/zod`

**Schema** (`src/features/auth/schemas/login.schema.ts`):
```ts
const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
});
```

**Pattern**:
```tsx
const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
  resolver: zodResolver(loginSchema),
});

<form onSubmit={handleSubmit(login)} noValidate>
  <Input {...register('email')} error={errors.email?.message} />
  <Input {...register('password')} error={errors.password?.message} />
  <Button type="submit" isLoading={isLoading}>Masuk</Button>
</form>
```

Features:
- `noValidate` disables native browser validation (Zod handles it)
- Password toggle (show/hide) via local `useState`
- Server error displayed above the form via `useAuth().error`
- Submit button disabled and shows spinner while `isLoading`

---

## 9. Middleware

### `src/proxy.ts` (exported as `middleware.ts`)

Next.js middleware runs on the **Edge runtime** before any page or API handler.

```ts
export function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|...svg|ico)$).*)'],
};
```

The matcher excludes:
- `/api/*` — route handlers
- `/_next/static`, `/_next/image` — Next.js internals
- Static assets (images, SVG, ICO)

**Logic**:

| Condition | Result |
|-----------|--------|
| Request to `/` with valid `auth-token` cookie | Redirect → `/languages` |
| Request to `/dashboard*` with valid `auth-token` cookie | Redirect → `/languages` |
| Request to any non-public route without `auth-token` | Redirect → `/` |
| All other requests | `NextResponse.next()` |

`PUBLIC_ROUTES` is currently `['/']`. Every other URL requires authentication.

> The middleware reads cookies directly from the request — it does not validate the JWT signature. Any non-empty `auth-token` cookie value is treated as authenticated. Token validity is only checked when the external backend returns a 401.

---

## 10. Protected Routes

All routes except `/` (login page) are protected. The protection is enforced at two layers:

### Layer 1 — Middleware (Edge, `proxy.ts`)
Runs before rendering. Redirects unauthenticated users to `/`. Fast, no database or network calls.

### Layer 2 — React Query / Component Logic (Client)
Pages check that required URL params are present and that data was loaded. Missing params or empty query results render "not found" states with links back to earlier steps. This is defensive — middleware should catch unauthenticated access before the page renders.

### Route Access Matrix

| URL | Auth required | Guard |
|-----|--------------|-------|
| `/` | No (public) | — |
| `/languages` | Yes | Middleware |
| `/syllabi` | Yes | Middleware |
| `/modules` | Yes | Middleware |
| `/assessment` | Yes | Middleware |
| `/grade` | Yes | Middleware |
| `/learning-path` | Yes | Middleware |
| `/learn` | Yes | Middleware |
| `/api/*` | Varies | Individual route handlers |

### `/api` Route Protection
API routes are excluded from the middleware matcher and must protect themselves. They do so by:
1. Reading the `auth-token` cookie and attaching it as a `Bearer` token when calling the external backend
2. Returning 401 JSON responses when the external API rejects the token
3. For `GET /api/auth/me`: checking for a non-empty `auth-token` cookie

There is no centralised API auth middleware — each route handler is responsible for its own authentication checks.

# Technical Debt Register — Kaifa Frontend

> Assessed: 2026-06-26  
> Method: full static analysis — no runtime testing.  
> Severity: 🔴 Critical · 🟠 High · 🟡 Medium · 🟢 Low

---

## 1. Security Issues

### 🔴 SEC-01 — Auth tokens set as non-httpOnly cookies
**File:** `src/features/auth/services/auth.service.ts:14-16`

`loginService()` calls the external API directly from the browser and writes both tokens via `document.cookie`. These cookies are **readable by JavaScript**, defeating the purpose of the httpOnly BFF pattern that was built for exactly this reason.

```ts
// Current — insecure
document.cookie = `auth-token=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
```

The correct path already exists: `POST /api/auth/login` calls `setAuthCookies()` which sets `httpOnly: true`. `loginService` must be changed to call `/api/auth/login` instead of the external API directly.

**Impact:** Any XSS vulnerability anywhere in the app can steal auth tokens.

---

### 🔴 SEC-02 — Hardcoded mock users in production auth route
**File:** `src/app/api/auth/me/route.ts:5-20`

The endpoint that identifies the current user is entirely mocked:

```ts
const MOCK_USERS = [
  { tokenId: 'mock-token-1', email: 'demo@kaifa.id', role: 'student' },
  { tokenId: 'mock-token-2', email: 'teacher@kaifa.id', role: 'teacher' },
];
```

Anyone who sets their `auth-token` cookie to the string `mock-token-1` gains authenticated access as a student. The route must proxy to the real backend `auth/me` endpoint and use `fetchWithAuthRefresh` for token refresh.

**Impact:** Authentication bypass in production.

---

### 🟠 SEC-03 — BFF login route built but never called
**Files:** `src/app/api/auth/login/route.ts` (unused), `src/features/auth/hooks/use-auth.ts:17`

`POST /api/auth/login` correctly proxies to the backend and sets httpOnly cookies, but the login flow never calls it. `use-auth.ts` calls `loginService`, which hits the external API directly (see SEC-01). The BFF route is dead code that represents the correct design.

---

## 2. Bugs

### 🔴 BUG-01 — `user` is always `null` after login
**Files:** `src/stores/auth.store.ts:18`, `src/features/auth/hooks/use-auth.ts:20`

`setUser(user)` is defined in the Zustand store but **never called** in the login flow. After a successful login, `isAuthenticated` becomes `true` but `user` remains `null` forever. Any component, page, or hook that reads `useAuthStore().user` to get the current user's name, email, or role will always receive `null`.

```ts
// use-auth.ts — onSuccess only calls setAuthenticated()
setAuthenticated();  // sets isAuthenticated: true
// setUser() is never called anywhere outside tests
```

---

### 🔴 BUG-02 — Learning chat STT has no timeout; can hang indefinitely
**File:** `src/features/learning/components/learning-chat.tsx:418-426`

`transcribeAudio()` in `LearningChat` fires a `speechToTextMutation` with no abort signal and no timeout:

```ts
async function transcribeAudio(audioBlob: Blob) {
  const payload = await speechToTextMutation.mutateAsync(audioBlob);
  // no AbortController, no timeout
  ...
}
```

The equivalent function in `AssessmentChat` (`assessment-chat.tsx:471-495`) uses a 20-second `AbortController` timeout. If the STT API hangs, the learning session will be permanently stuck in the transcribing state with no recovery path.

---

### 🟠 BUG-03 — Server services don't retry on 401 (no token refresh)
**Files:**  
- `src/features/assessment/services/assessment.service.ts:34-48`  
- `src/features/learning/services/learning-path.service.ts:142-160`, `:219-235`  
- `src/features/syllabus/services/syllabus.service.ts:395-435`

All three server-side services use a local `getAuthHeaders()` helper and plain `fetch()`. When the access token expires and the backend returns a 401, these calls fail immediately with no retry.

Route handlers that use `fetchWithAuthRefresh()` handle this correctly (`/api/assessment/chat`, `/api/learning/chat`, etc.). The four service functions above should use the same pattern.

```ts
// Current — no retry
const authHeaders = await getAuthHeaders();
const response = await fetch(url, { headers: authHeaders }); // fails silently on 401
```

---

### 🟡 BUG-04 — Login always navigates to `/languages` even when `setAuthenticated()` is skipped
**File:** `src/features/auth/hooks/use-auth.ts:18-25`

```ts
onSuccess: (response) => {
  if (response.success) {   // <-- always true (loginService throws on !success)
    setAuthenticated();
  }
  queryClient.invalidateQueries({ queryKey: ['auth'] });
  router.push('/languages');  // called unconditionally
},
```

`loginService` throws an error when `response.success` is false, so the `if (response.success)` guard is dead code — `setAuthenticated()` is always called. The guard implies a design intent (don't mark authenticated if login "soft-failed") that is never exercised. If that intent is ever needed, the guard must move to gate `router.push` as well, not just `setAuthenticated`.

---

## 3. Duplicated Code

### 🟠 DUP-01 — 1,570-line chat component split with ~60% shared logic
**Files:**  
- `src/features/assessment/components/assessment-chat.tsx` (878 lines)  
- `src/features/learning/components/learning-chat.tsx` (692 lines)

The following are defined independently in both files, byte-for-byte or near-identical:

| Symbol | assessment-chat.tsx | learning-chat.tsx |
|--------|---------------------|-------------------|
| `interface ChatMessage` | :44 | :29 |
| `interface SpeechToTextResponse` | :36 | :35 |
| `const preferredAudioMimeTypes` | :51 | :43 |
| `function getSupportedAudioMimeType()` | :58 | :45 |
| `function MicrophoneIcon()` | :188 | — (same icon, different file) |
| `function PlayIcon()` | :202 | — |
| `function AiAvatar()` | :216 | :89 |
| `function playMessage()` | :383 | :330 |
| `function stopRecordingStream()` | :422 | :369 |
| `function stopActiveRecording()` | :427 | :374 |
| `function toggleListening()` | :497 | :428 |
| All MediaRecorder `useRef` + `useState` declarations | :314-323 | :267-276 |
| Message scroll `useEffect` | :348 | :306 |
| Media cleanup `useEffect` | :355 | :313 |

**Fix:** Extract `useAudioRecorder(onTranscript)` hook (MediaRecorder state + STT logic) and `useTts()` hook into `src/features/chat/hooks/`. Move `MicrophoneIcon`, `PlayIcon`, `AiAvatar` to `src/features/chat/components/`. Both chat components then own only their unique logic (assessment result persistence, learning step routing).

---

### 🟠 DUP-02 — `createApiUrl` defined five times
**Files:**

| File | Line | Exported? |
|------|------|-----------|
| `src/features/auth/server/token-refresh.ts` | 11 | ✅ yes |
| `src/features/assessment/services/assessment.service.ts` | 8 | no |
| `src/features/learning/services/learning-path.service.ts` | 23 | no |
| `src/features/syllabus/services/syllabus.service.ts` | 20 | no |
| `src/features/auth/services/auth.service.ts` | 4 | no (variant) |

The version in `token-refresh.ts` is already exported. The other three services should import it instead of re-declaring it. `auth.service.ts` has a one-argument variant that wraps the same logic.

---

### 🟠 DUP-03 — `getAuthHeaders` defined three times
**Files:**

| File | Line |
|------|------|
| `src/features/assessment/services/assessment.service.ts` | 12 |
| `src/features/learning/services/learning-path.service.ts` | 27 |
| `src/features/syllabus/services/syllabus.service.ts` | 365 |

All three are identical:
```ts
async function getAuthHeaders() {
  try {
    const token = (await cookies()).get('auth-token')?.value;
    return token ? { Authorization: `Bearer ${token}` } : undefined;
  } catch {
    return undefined;
  }
}
```

Should be exported from `src/features/auth/server/token-refresh.ts` alongside `fetchWithAuthRefresh`.

---

### 🟡 DUP-04 — `serializeLearningPathForApi` exported from two modules
**Files:**  
- `src/features/learning/services/learning.client.ts:54`  
- `src/features/learning/services/learning-path.service.ts:162`

Both are identical implementations. `learn/page.tsx` imports from `learning.client.ts`. The one in `learning-path.service.ts` is server-side dead code — it is exported but never imported anywhere except the test file.

---

### 🟡 DUP-05 — Storage key string and factory function duplicated
**Files:**  
- `src/features/assessment/components/assessment-chat.tsx:50,54`  
- `src/features/assessment/components/assessment-grade-result.tsx:15,112`

Both files independently define:
```ts
const latestAssessmentResultStorageKey = 'kaifa:assessment-result:latest';

function createAssessmentResultStorageKey(moduleId: string) {
  return `kaifa:assessment-result:${moduleId}`;
}
```

If the key schema changes, both files must be updated in sync. These should live in a shared `src/features/assessment/constants.ts` or `utils.ts`.

---

## 4. Dead Code

### 🟠 DEAD-01 — `getMeService()` exported but never called
**File:** `src/features/auth/services/auth.service.ts:39`

```ts
export async function getMeService(): Promise<User> {
  return apiClient.get<User>('/api/auth/me').catch(() => {
    throw new Error('Sesi tidak valid');
  });
}
```

Only referenced in `auth.service.test.ts`. The endpoint it calls (`/api/auth/me`) is itself broken (see SEC-02). Safe to delete until the `me` endpoint is fixed and there is a real caller.

---

### 🟡 DEAD-02 — `setUser()` store action never called
**File:** `src/stores/auth.store.ts:18`

`setUser(user: User)` is defined in the Zustand store and exported in the interface, but is never invoked in production code (only in `auth.store.test.ts`). The consequence is described in BUG-01. Either wire up `setUser` in `use-auth.ts` after login, or remove the action and `User` field from the store until there is a working `me` endpoint to populate it from.

---

### 🟡 DEAD-03 — `serializeLearningPathForApi` in `learning-path.service.ts` is dead
**File:** `src/features/learning/services/learning-path.service.ts:162`

Exported but never imported outside its test file. The identical function in `learning.client.ts` is the one actually used by `learn/page.tsx`. Remove the server-side export or consolidate (see DUP-04).

---

### 🟢 DEAD-04 — `if (response.success)` guard in `onSuccess` is always true
**File:** `src/features/auth/hooks/use-auth.ts:19`

`loginService` throws an error when the API returns `success: false`. TanStack Mutation only calls `onSuccess` when the `mutationFn` resolves, so `response.success` is always `true` at that point. The guard is unreachable dead code.

---

## 5. Anti-Patterns

### 🟠 AP-01 — `<html lang="id">` hardcoded regardless of language selection
**File:** `src/app/layout.tsx:12`

```tsx
<html lang="id" ...>
```

The app supports English and Arabic. The `lang` attribute should reflect the content language for screen readers, search engines, and browser spell-check. When a user selects Arabic, the document still declares Indonesian.

---

### 🟠 AP-02 — Three fetch patterns in one codebase with no consistency
**Pattern comparison:**

| Layer | Pattern | Token refresh on 401? |
|-------|---------|----------------------|
| Route handlers (`/api/learning/chat`, etc.) | `fetchWithAuthRefresh()` | ✅ yes |
| Server services (`assessment.service.ts`, etc.) | `getAuthHeaders()` + plain `fetch()` | ❌ no |
| Client-side services | `apiClient` (Axios, BFF only) | ❌ no |

Server-side services should use `fetchWithAuthRefresh` for consistent 401 handling. The current split means that chat messages refresh tokens correctly, but starting a new session (`/start`), generating a path (`/generate`), or loading the syllabus will fail silently when the access token expires.

---

### 🟠 AP-03 — `mutateAsync(...).catch(() => undefined)` silently swallows errors
**File:** `src/features/auth/hooks/use-auth.ts:41`

```ts
const login = async (credentials: LoginCredentials) => {
  setError(null);
  await loginMutation.mutateAsync(credentials).catch(() => undefined);
};
```

Errors from `loginMutation` are intentionally swallowed here (the `onError` handler sets `error` state, so the error is not lost — but the `catch` makes it impossible for callers of `login()` to distinguish success from failure). If a caller ever needs to `await login()` and then conditionally act, it cannot.

---

### 🟡 AP-04 — No `.env.example` file
**Scope:** repository root

The repo has no `.env.example`. A new developer has no documented list of required environment variables. Currently used:

| Variable | Required | Used in |
|----------|---------|---------|
| `NEXT_PUBLIC_API_URL` | Yes | Client + all server services |
| `SYLLABUS_API_URL` | Optional override | `syllabus.service.ts` |
| `NODE_ENV` | Set by runtime | `token-refresh.ts` (Secure flag) |

`SYLLABUS_API_URL` is especially easy to miss — it appears nowhere in CI, Docker, or any docs.

---

### 🟡 AP-05 — `queryClient.invalidateQueries` not awaited in login
**File:** `src/features/auth/hooks/use-auth.ts:22`

```ts
queryClient.invalidateQueries({ queryKey: ['auth'] });
router.push('/languages');
```

`invalidateQueries` returns a promise. Not awaiting it means the navigation fires before the invalidation is guaranteed to have triggered any refetches. For the `['auth']` key this is low-risk today (no query uses it), but the pattern will silently misbehave if a query with that key is ever added.

---

### 🟢 AP-06 — `subscribeAssessmentResult` and `subscribeAuthTokenInitials` are no-op stubs
**Files:**  
- `src/features/assessment/components/assessment-grade-result.tsx:116`  
- `src/features/auth/utils/jwt-profile.ts:70`

Both return `() => undefined` — they never actually subscribe to anything. `useSyncExternalStore` with a stub subscribe means the store value is read once on mount and never updated if the underlying data changes (e.g., new JWT issued, new result written).

This is acceptable for `subscribeAuthTokenInitials` (JWT only changes on login/logout, which causes navigation). For `subscribeAssessmentResult`, if the result were written to sessionStorage after the component mounts, the UI would not update. Currently the component always mounts after the result is written, so it is safe — but fragile.

---

## 6. Performance Issues

### 🟡 PERF-01 — Two 700–900 line client components with no lazy loading
**Files:** `assessment-chat.tsx`, `learning-chat.tsx`

Both are eagerly imported by their parent pages. They include large bilingual copy objects (100+ lines of string literals each), SVG components, and all MediaRecorder/audio logic regardless of whether the user's browser supports voice input.

Lazily loading the chat components (`next/dynamic` with `ssr: false`) would defer parsing until the page is actually navigated to, reducing the initial JS bundle for the assessment and learn routes.

---

### 🟢 PERF-02 — Bilingual copy objects defined at module scope (zero cost) but duplicated in spirit
**Files:** `assessment-chat.tsx:83-186`, `learning-chat.tsx:126-227`

The copy objects (`assessmentChatCopy`, `learningChatCopy`) are module-level constants — they are not recreated on render, so there is no runtime cost. However, both files carry their own full Arabic + English translation sets. Any future change to a shared phrase requires editing two files.

---

## 7. Summary Table

| ID | Severity | Category | File(s) |
|----|----------|----------|---------|
| SEC-01 | 🔴 Critical | Security | `auth.service.ts` |
| SEC-02 | 🔴 Critical | Security | `api/auth/me/route.ts` |
| SEC-03 | 🟠 High | Security | `api/auth/login/route.ts` (dead), `use-auth.ts` |
| BUG-01 | 🔴 Critical | Bug | `auth.store.ts`, `use-auth.ts` |
| BUG-02 | 🔴 Critical | Bug | `learning-chat.tsx` |
| BUG-03 | 🟠 High | Bug | `assessment.service.ts`, `learning-path.service.ts`, `syllabus.service.ts` |
| BUG-04 | 🟡 Medium | Bug | `use-auth.ts` |
| DUP-01 | 🟠 High | Duplication | `assessment-chat.tsx`, `learning-chat.tsx` |
| DUP-02 | 🟠 High | Duplication | 5 files |
| DUP-03 | 🟠 High | Duplication | 3 files |
| DUP-04 | 🟡 Medium | Duplication | `learning.client.ts`, `learning-path.service.ts` |
| DUP-05 | 🟡 Medium | Duplication | `assessment-chat.tsx`, `assessment-grade-result.tsx` |
| DEAD-01 | 🟠 High | Dead code | `auth.service.ts` |
| DEAD-02 | 🟡 Medium | Dead code | `auth.store.ts` |
| DEAD-03 | 🟡 Medium | Dead code | `learning-path.service.ts` |
| DEAD-04 | 🟢 Low | Dead code | `use-auth.ts` |
| AP-01 | 🟠 High | Anti-pattern | `layout.tsx` |
| AP-02 | 🟠 High | Anti-pattern | All server services |
| AP-03 | 🟠 High | Anti-pattern | `use-auth.ts` |
| AP-04 | 🟡 Medium | Anti-pattern | repo root |
| AP-05 | 🟡 Medium | Anti-pattern | `use-auth.ts` |
| AP-06 | 🟢 Low | Anti-pattern | `assessment-grade-result.tsx`, `jwt-profile.ts` |
| PERF-01 | 🟡 Medium | Performance | `assessment-chat.tsx`, `learning-chat.tsx` |
| PERF-02 | 🟢 Low | Performance | `assessment-chat.tsx`, `learning-chat.tsx` |

---

## 8. Recommended Fix Order

### Sprint 1 — Must fix before production
1. **SEC-01 + SEC-03**: Fix `loginService` to call `/api/auth/login` (BFF) instead of the external API directly. The httpOnly cookie infrastructure already exists.
2. **SEC-02**: Replace `MOCK_USERS` in `/api/auth/me` with a real proxy to the backend `auth/me` endpoint using `fetchWithAuthRefresh`.
3. **BUG-01**: After fixing SEC-02, call `setUser(userData)` in `use-auth.ts` `onSuccess` with the response from `getMeService`.
4. **BUG-02**: Add the same `AbortController` + 20-second timeout to `transcribeAudio` in `learning-chat.tsx`.

### Sprint 2 — Reduce maintenance surface
5. **DUP-02 + DUP-03**: Export `createApiUrl` and `getAuthHeaders` from `token-refresh.ts`; delete the 4 private copies.
6. **BUG-03**: Replace `getAuthHeaders` + plain `fetch` in the 3 service files with `fetchWithAuthRefresh`.
7. **AP-04**: Add `.env.example` with all three env vars documented.
8. **DEAD-01 + DEAD-03**: Delete `getMeService` from `auth.service.ts` and `serializeLearningPathForApi` from `learning-path.service.ts`.
9. **DUP-05**: Move `latestAssessmentResultStorageKey` and `createAssessmentResultStorageKey` to `src/features/assessment/utils.ts`.

### Sprint 3 — Structural refactoring
10. **DUP-01**: Extract `useAudioRecorder`, `useTts`, and shared icon/avatar components from the two chat components.
11. **AP-01**: Make `<html lang>` dynamic based on selected language (passed via a React context or a cookie).
12. **PERF-01**: Lazy-load both chat components with `next/dynamic`.

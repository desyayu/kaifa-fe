# KAIFA - AI-Based Language Learning Platform

Frontend web application for **Kaifa**, an AI-powered language learning platform. Built with Next.js 16, TypeScript, and Tailwind CSS 4.

---

## Tech Stack

| Layer     | Library                                   |
| --------- | ----------------------------------------- |
| Framework | Next.js 16, React 19                      |
| Language  | TypeScript 5 (strict)                     |
| Styling   | Tailwind CSS 4, clsx, tailwind-merge      |
| State     | Zustand 5 (with localStorage persistence) |
| Forms     | React Hook Form 7 + Zod 4                 |
| Testing   | Jest 30, Testing Library                  |
| Linting   | ESLint 9, Prettier 3                      |
| Git Hooks | Husky 9, lint-staged                      |

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/          # Login page
│   ├── (languages)/languages/ # Language selection
│   ├── (syllabus)/syllabi/    # Syllabus selection
│   ├── api/auth/              # Route handlers (login, logout, me)
│   ├── layout.tsx
│   └── page.tsx               # Login entry point
├── components/ui/             # Reusable UI: Button, Input, Label
├── features/auth/             # Auth feature module
│   ├── components/            # LoginForm
│   ├── hooks/                 # useAuth
│   ├── schemas/               # Zod validation schemas
│   ├── services/              # API calls
│   └── types/                 # TypeScript types
├── lib/
│   ├── api/client.ts          # HTTP client (get, post, put, delete)
│   └── utils/cn.ts            # clsx + tailwind-merge utility
├── stores/auth.store.ts       # Zustand auth store
├── types/api.types.ts         # Shared API types
└── proxy.ts                   # Middleware - route protection
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v24.11.1
- [pnpm](https://pnpm.io/) (enabled via Corepack: `corepack enable`)

---

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root path displays the login page.

---

## Demo Accounts

The app runs with a mock backend - no real server required.

| Email              | Password      | Role    |
| ------------------ | ------------- | ------- |
| `demo@kaifa.id`    | `password123` | student |
| `teacher@kaifa.id` | `password123` | teacher |

---

## Auth Flow

1. User submits login form -> `POST /api/auth/login`
2. Server validates credentials, sets `auth-token` httpOnly cookie (7-day expiry)
3. User state saved to Zustand store (persisted to `localStorage`)
4. Proxy (`proxy.ts`) guards protected routes such as `/languages` and `/syllabi`
5. Authenticated users on `/` are redirected to `/languages`

---

## Environment Variables

| Variable              | Default | Description                       |
| --------------------- | ------- | --------------------------------- |
| `NEXT_PUBLIC_API_URL` | `""`    | Base URL for API calls (optional) |
| `SYLLABUS_API_URL`    | `""`    | Backend URL for syllabus data     |

---

## Scripts

```bash
pnpm dev              # Start development server
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm lint:fix         # Auto-fix ESLint errors
pnpm format           # Format with Prettier
pnpm format:check     # Check formatting
pnpm type-check       # TypeScript check (tsc --noEmit)
pnpm test             # Run Jest
pnpm test:watch       # Jest watch mode
pnpm test:coverage    # Jest with coverage report (70% threshold)
```

---

## Git Hooks

- **pre-commit** - runs lint-staged: ESLint + Prettier on staged files
- **pre-push** - runs `type-check` and `test` before push

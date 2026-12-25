<div align="center">

# Salmandan — Cancer Self-Care Platform

**A full-stack, Persian RTL web application for elderly cancer patients to track symptoms, manage medication reminders, follow educational content, and access emergency support.**

[![CI](https://github.com/amirazaridev/salmandan-front-app/actions/workflows/ci.yml/badge.svg)](https://github.com/amirazaridev/salmandan-front-app/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/amirazaridev/salmandan-front-app/blob/main/LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Prisma 7](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[Live Demo](https://YOUR_LIVE_DEMO_URL) · [Report a Bug](https://github.com/amirazaridev/salmandan-front-app/issues) · [Repository](https://github.com/amirazaridev/salmandan-front-app)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Run with Docker](#run-with-docker)
- [Testing & Quality](#testing--quality)
- [Security & Production Notes](#security--production-notes)
- [Medical Disclaimer](#medical-disclaimer)
- [License](#license)

---

## Overview

**Salmandan** (*سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان*) is a full-stack self-care companion designed for elderly patients undergoing cancer treatment. It provides a calm, accessible, fully right-to-left (RTL) Persian interface for daily symptom logging, medication scheduling, guided educational reading, and emergency access — backed by a secure server-side architecture and relational PostgreSQL database.

Built with **Next.js 16 App Router** and **React 19**, the application uses **React Server Components** for data fetching and **Server Actions** for mutations, eliminating the need for a separate REST API layer while keeping database access strictly on the server.

## Tech Stack

<div align="center">

![Tech Stack Icons](https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,postgres,prisma,vitest,docker,githubactions)

<br/>

<a href="https://ui.shadcn.com/" target="_blank"><img src="https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white" alt="shadcn/ui" /></a>
<a href="https://vitest.dev/" target="_blank"><img src="https://img.shields.io/badge/Vitest-1C1E21?style=for-the-badge&logo=vitest&logoColor=FCC72B" alt="Vitest" /></a>
<a href="https://recharts.org/" target="_blank"><img src="https://img.shields.io/badge/Recharts-1E1E2E?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHJlY3QgeD0iMiIgeT0iMTIiIHdpZHRoPSI1IiBoZWlnaHQ9IjEwIiByeD0iMSIgZmlsbD0iIzg4ODRkOCIvPjxyZWN0IHg9IjkuNSIgeT0iNyIgd2lkdGg9IjUiIGhlaWdodD0iMTUiIHJ4PSIxIiBmaWxsPSIjODJjYTlkIi8%2BPHJlY3QgeD0iMTciIHk9IjIiIHdpZHRoPSI1IiBoZWlnaHQ9IjIwIiByeD0iMSIgZmlsbD0iI2ZmODA0MiIvPjwvc3ZnPg%3D%3D" alt="Recharts" /></a>
<a href="https://github.com/panva/jose" target="_blank"><img src="https://img.shields.io/badge/jose-111827?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmJiZjI0IiBzdHJva2Utd2lkdGg9IjIuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSI3LjUiIGN5PSIxNS41IiByPSI0LjUiLz48cGF0aCBkPSJtMjEgMi05LjYgOS42Ii8%2BPHBhdGggZD0ibTE1LjUgNy41IDMgM0wyMiA3bC0zLTMiLz48L3N2Zz4%3D&logoColor=FBBF24" alt="jose" /></a>
<a href="https://react-hook-form.com/" target="_blank"><img src="https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white" alt="React Hook Form" /></a>
<a href="https://www.postgresql.org/" target="_blank"><img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" /></a>

</div>

| Layer | Technologies |
| --- | --- |
| **Framework & Language** | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, shadcn/ui (Radix UI), Hugeicons, tw-animate-css, Sonner |
| **Forms & Validation** | React Hook Form, Zod 4, `@hookform/resolvers` |
| **Database & ORM** | PostgreSQL 18, Prisma 7 with `@prisma/adapter-pg` |
| **Authentication & Security** | JWT (HS256 via `jose`), `bcryptjs` password hashing, HttpOnly session cookies, Next.js `proxy.ts` route protection |
| **Data Visualization** | Recharts (symptom trend charts) |
| **Localization** | Persian RTL (`dir="rtl"`, `lang="fa"`), local IRANSansX font via `next/font/local`, Jalali calendar & `Asia/Tehran` timezone utilities |
| **Testing** | Vitest, Testing Library, jsdom (unit, DOM & PostgreSQL-backed integration tests) |
| **DevOps & CI/CD** | Docker multi-stage builds (`standalone` output), Docker Compose, GitHub Actions CI |

## Key Features

- **Secure Authentication & Sessions**
  - Multi-step registration and national-code login with Zod validation.
  - Signed JWT session tokens (`jose`) stored in `HttpOnly`, `SameSite=Lax` cookies (with `Secure` in production) and backed by a database `Session` table supporting server-side revocation.
  - Password hashing with `bcryptjs` and route protection via `src/proxy.ts` (redirects unauthenticated users away from `/dashboard/*` and handles stale tokens on auth pages).

- **Patient Overview Dashboard**
  - Interactive symptom trend charts powered by Recharts, today's medication reminders, and personalized suggested articles.
  - Responsive layout with desktop sidebar and mobile bottom navigation, plus route-level loading skeletons.

- **Symptom Tracking with Safety-Flag Detection**
  - Structured daily symptom questionnaire with draft saving, scoring, and progress indicators.
  - Automated **safety-flag rules** that detect high-risk answers (e.g., bleeding, falls, self-harm, severe vomiting, or significant breathlessness) for prompt attention.
  - Calendar logic aligned with the `Asia/Tehran` timezone and Persian (Jalali) date formatting.

- **Medication & Care Reminders**
  - Full CRUD for reminders organized by customizable categories with icons and color tones.
  - Date, time, and period scheduling, completion toggling, and automatic day-rollover handling.

- **Educational Library & Reading Progress**
  - Categorized health articles (physical, social, psychological, and spiritual well-being) seeded with optimized **WebP cover images hosted on Supabase Storage**.
  - Persistent per-user reading progress tracking and article URL whitelist validation (`png`, `jpg`, `jpeg`, `webp`, or HTTPS).

- **Patient Profile & Emergency Page**
  - Profile editing for cancer type, treatment stage, age, gender, and contact details.
  - Dedicated emergency screen with an optional configurable "Call Nurse" action (`NURSE_PHONE`).

## Architecture

The project follows a **feature-based modular architecture** on top of Next.js App Router. UI components, business domain logic, validation schemas, server actions, and data repositories are grouped by domain under `src/features/<domain>/`, while cross-cutting infrastructure lives in `src/server` and shared UI utilities in `src/shared`.

```mermaid
flowchart TD
    Client["Browser — React 19 Client Components<br/>React Hook Form · Zod · Tailwind CSS RTL"]

    subgraph Next["Next.js 16 App Router"]
        Proxy["proxy.ts — Edge Route Guard<br/>JWT verification & cookie cleanup"]
        RSC["Server Components<br/>Initial page data fetching"]
        SA["Server Actions<br/>Authenticated mutations"]
    end

    subgraph Features["Feature Modules (src/features/*)"]
        Actions["actions/ — Thin Server Action handlers"]
        Domain["domain/ — Pure business rules & selectors"]
        Schemas["schemas/ — Zod validation"]
        Repos["server/ — Feature repositories"]
        Actions --> Schemas
        Actions --> Domain
        Actions --> Repos
    end

    subgraph Infra["Infrastructure (src/server)"]
        Auth["auth/ — JWT (jose), bcrypt, session cookies"]
        DB["db/ — Prisma Client (server-only singleton)"]
        SharedRepos["repositories/ — User & session repositories"]
    end

    PG[("PostgreSQL 18")]
    Storage["Supabase Storage — WebP Cover Images"]

    Client --> RSC
    Client --> SA
    Proxy --> Auth
    RSC --> Repos
    SA --> Actions
    Repos --> DB
    Auth --> SharedRepos
    SharedRepos --> DB
    DB --> PG
    RSC -.-> Storage
```

### Directory Structure

```text
├── prisma/
│   ├── migrations/              # Versioned SQL database migrations
│   ├── seed/ & seed-data/       # Idempotent seed logic (users, articles, schedules, history)
│   ├── schema.prisma            # Data models (User, Session, SymptomRecord, Reminder, Article...)
│   └── seed.ts                  # Seed entry point using @prisma/adapter-pg
├── src/
│   ├── app/                     # Next.js App Router routes, layouts, loading/error boundaries
│   │   ├── (auth)/              # Route group: /login, /signup
│   │   └── dashboard/           # Protected route groups: (main) and (secondary) incl. /emergency
│   ├── features/                # Domain-driven feature modules
│   │   ├── auth/                # actions/, components/, domain/, schemas/
│   │   ├── symptoms/            # actions/, components/, domain/ (scoring, safety), schemas/, server/
│   │   ├── reminders/           # Reminder CRUD, scheduling & repository logic
│   │   ├── education/           # Articles, reading progress & safe cover image helpers
│   │   ├── overview/            # Dashboard trend summaries & suggested articles
│   │   ├── profile/             # Patient profile update flow
│   │   └── landing/             # Public landing page sections
│   ├── server/                  # Server-only infrastructure (auth, Prisma client, logger, repositories)
│   ├── shared/                  # Reusable UI components (ui/, layout/, skeletons/), hooks, lib, constants
│   ├── assets/                  # Local font files (IRANSansX woff2)
│   └── proxy.ts                 # Route protection & JWT session checks
├── tests/                       # unit/, dom/, integration/ suites + setup stubs
├── .github/workflows/ci.yml     # GitHub Actions CI pipeline
├── Dockerfile                   # Multi-stage Docker build (deps, dev, builder, runner)
└── docker-compose.yml           # Production-like stack with PostgreSQL + automatic migrations
```

## Getting Started

### Prerequisites

- **Node.js 22+** and **npm 10.9+** (see `engines` and `packageManager` in `package.json`)
- **PostgreSQL 18** running locally or via Docker

### 1. Clone & Install

```bash
git clone https://github.com/amirazaridev/salmandan-front-app.git
cd salmandan-front-app
npm ci
```

`postinstall` automatically generates the Prisma Client into `src/generated/prisma`.

### 2. Configure Environment Variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

Generate a secure `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

| Variable | Description | Default / Example |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://salmandan:salmandan@localhost:5432/salmandan?schema=public` |
| `JWT_SECRET` | Secret key for signing HS256 session JWTs (required) | Generate with the command above |
| `JWT_EXPIRES_IN_SECONDS` | Session token and cookie lifetime (seconds) | `86400` (1 day) |
| `NURSE_PHONE` | Phone number dialed by the "Call Nurse" button on the emergency page (leave empty to hide) | `09121234567` |
| `ALLOWED_DEV_ORIGINS` | Comma-separated extra origins allowed to reach the dev server | `""` (localhost only) |
| `DEMO_NATIONAL_CODE` | National code for the seeded demo user | `1330011104` |
| `DEMO_PASSWORD` | Password for the seeded demo user | `password` |

### 3. Database Migration, Seed & Run

Start a local PostgreSQL instance (or run `docker compose up -d postgres`), then apply migrations and seed realistic sample data:

```bash
npm run db:deploy    # Apply existing migrations (or `npm run db:migrate` for development)
npm run db:seed      # Seed categories, articles, demo user, reminders and symptom history
npm run dev          # Start the dev server on http://localhost:3000
```

> The seeder creates a demo account using `DEMO_NATIONAL_CODE` and `DEMO_PASSWORD` from your `.env` file, along with pre-populated symptom history and reminder schedules so charts and dashboards can be explored immediately. Demo login hints are shown on the login page outside production.

## Run with Docker

A production-like environment (Next.js standalone output + PostgreSQL 18 + automatic schema migrations) can be started with Docker Compose. Set `JWT_SECRET` in your `.env` file first, then run:

```bash
# Build and start PostgreSQL, run migrations, and start the app
docker compose up --build

# Optional: seed demo data using the migrate service image
docker compose run --rm migrate npm run db:seed
```

- The app listens on port `3000` (`APP_PORT` can override the host port).
- Migrations run automatically through a one-shot `migrate` service before the `app` container starts.
- Production images run as a **non-root** user (`nextjs`) using Next.js `output: "standalone"` (`NEXT_OUTPUT=standalone`).

## Testing & Quality

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run strict TypeScript checks (`tsc --noEmit`) |
| `npm test` | Run unit and component/DOM tests with Vitest + Testing Library (**186 passing tests** across 22 files) |
| `npm run test:integration` | Run server/database integration tests (requires `DATABASE_URL` pointing to a running PostgreSQL instance with migrations applied) |
| `npm run build` | Production build check |
| `npm run format` | Format source files with Prettier (`prettier-plugin-tailwindcss`) |
| `npm run db:studio` | Open Prisma Studio to inspect database records |

### Continuous Integration

GitHub Actions (`.github/workflows/ci.yml`) runs on every push to `main` and pull request. It spins up a **PostgreSQL 18** service container and executes:

`npm ci` → `prisma generate` → `next typegen` → `db:deploy` → **lint** → **typecheck** → **unit/DOM tests** → **integration tests** → **production build**.

## Security & Production Notes

- **Server-only data access:** Prisma and auth modules are marked with `server-only` so database clients and secrets can never leak into client bundles.
- **Session lifecycle:** Sessions can be revoked server-side via the `Session` table; invalid or expired tokens are automatically cleared on redirect.
- **HTTP hardening headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and restrictive `Permissions-Policy` (camera, microphone, geolocation disabled) are set globally in `next.config.ts`.
- **Image safety:** Remote cover images are restricted to trusted HTTPS patterns (`next.config.ts`) and validated via `coverImageUrl` before rendering.
- **Optimized media:** Educational cover images were converted from PNG to high-quality WebP (quality 85, dimensions preserved), reducing total cover payload by **~94%** (from ~5.8 MB to ~330 KB) for fast mobile loading.
- **Docker builds:** `.dockerignore` excludes `.env` and generated artifacts from build contexts; `JWT_SECRET` is supplied only at runtime.

## Medical Disclaimer

This project is a portfolio and educational software demonstration. Content provided in the educational library is for general information only and is **not a substitute for professional medical advice, diagnosis, or treatment**. Patients should always consult their healthcare team regarding symptoms or treatment decisions.

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

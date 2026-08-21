# Game Review App — Project Specification

## 1. Overview

A web application for browsing a list of games, writing reviews, and reading
reviews from other users — enabling people to share their opinions and see
what others think about a game.

## 2. Architecture

Both apps ship as Docker containers orchestrated by `compose.yml`. The
frontend talks to the backend exclusively from the server side (RSC and
server actions) using `API_BASE_URL`, which defaults to the compose service
name `http://backend:3001/api`.

```
┌──────────────────── Docker Compose ────────────────────┐
│                                                        │
│  ┌─────────────┐    REST/JSON     ┌─────────────┐      │
│  │  Frontend   │ ───────────────▶ │   Backend   │      │
│  │  Next.js    │ ◀─────────────── │   NestJS    │      │
│  │  :3000      │   server side    │  :3001      │      │
│  └─────────────┘                  └──────┬──────┘      │
│        ▲                                 │             │
│        │ HTTP                            ▼             │
│  ┌─────┴─────┐                    ┌─────────────┐      │
│  │  Browser  │                    │  JSON file  │      │
│  └───────────┘                    │  db.json in │      │
│                                   │ named volume│      │
│                                   └─────────────┘      │
└────────────────────────────────────────────────────────┘
```

- Frontend and backend are fully separated (`game-frontend/`, `game-backend/`)
- Communication happens exclusively over a REST API (JSON)
- No external database — data is stored in a local file or memory

## 3. Tech Stack

### 3.1 Frontend (`game-frontend/`)

| Aspect    | Choice                                              |
| --------- | --------------------------------------------------- |
| Framework | Next.js (App Router) + TypeScript                   |
| UI        | shadcn/ui + Tailwind CSS (inline classes)           |
| State     | Zustand (only if necessary)                         |
| Theme     | Modern glassmorphism — purple & dark gray, dark-only |
| Images    | Public image URLs with lazy loading                 |
| Rendering | Incremental Static Regeneration (ISR)               |

**Code rules:**

- DRY & Atomic Design principles
- Max 300 lines per file — split into sections/components when exceeded
- Clean and consistent project structure
- Fully responsive across all screen sizes

### 3.2 Backend (`game-backend/`)

| Aspect  | Choice                                  |
| ------- | --------------------------------------- |
| Framework | NestJS + TypeScript                   |
| ORM     | Drizzle (if necessary)                  |
| Storage | SQLite or JSON file (in-memory acceptable) |

**Architecture rules:**

- `Game` and `Review` as separate modules/models
- Business logic lives in the service layer, decoupled from HTTP controllers
- Input validation on every endpoint

## 4. Data Model

```
Game                              Review
├─ id: string                     ├─ id: string
├─ title: string                  ├─ gameId: string (FK)
├─ platform?: string              ├─ reviewerName: string
├─ genre?: string                 ├─ rating: number (1–5)
├─ imageUrl?: string              ├─ text: string
└─ description?: string           └─ createdAt: Date
```

## 5. API Contract

| Method | Endpoint               | Description                    |
| ------ | ---------------------- | ------------------------------ |
| `GET`  | `/games`               | List all games                 |
| `GET`  | `/games/:id`           | Get a single game's details    |
| `GET`  | `/games/:id/reviews`   | List all reviews for a game    |
| `POST` | `/games/:id/reviews`   | Create a new review for a game |

## 6. Functional Requirements

- [x] FR-1: Display a list of games (required: title; optional: platform, genre)
- [x] FR-2: Clicking a game shows its details and all of its reviews
- [x] FR-3: A review contains text, reviewer name, and rating (1–5 stars)
- [x] FR-4: Users can submit a new review through the app
- [x] FR-5: New reviews appear immediately without restarting the app
- [x] FR-6: Seed example data (a few games + reviews) so the app is not empty

## 7. Non-Functional Requirements

- [x] NFR-1: Frontend & backend are separate components talking over REST
- [x] NFR-2: Business logic is separated from the HTTP layer (backend)
- [x] NFR-3: The app has a build step (npm scripts)
- [x] NFR-4: Dockerized — frontend & backend runnable with a single command
      (`docker compose up --build`)
- [x] NFR-5: No external database

## 8. Quality & Testing

- [x] Unit tests — backend (11 passing) & frontend (36 passing)
- [x] E2E tests — backend API (12 passing) & frontend flow with Playwright
      (3 passing: browse list → open detail → submit review)
- [x] All code passes `tsc --noEmit` and lint (frontend & backend)
- [ ] Test coverage for all public functions

## 9. Deliverables

- [x] Source code for frontend & backend
- [x] `Dockerfile` per app + `compose.yml` (verified with
      `docker compose up --build`, both containers healthy)
- [x] `README.md` covering:
  - How to build & run (single command: `docker compose up --build`)
  - How to run tests
  - Notes on technical decisions & assumptions
  - What would be improved with more time
  - Anything not completed

## 10. Out of Scope

- Login / user accounts / authentication
- A real external database
- Perfect visual design (clarity > aesthetics)

## 11. Milestones

1. [x] **Setup** — scaffold NestJS API + Next.js app, configure lint/tsc/tests
2. [x] **Backend** — Game & Review models, CRUD endpoints, seed data, unit
   tests, Swagger docs at /api/docs
3. [x] **Frontend** — list & detail pages, review form, API integration,
   theming (incl. pagination, Orbitron/Poppins fonts, hidden scrollbar)
4. [x] **Testing** — backend (unit + e2e) and frontend (unit + e2e with
   Playwright), all tests pass across both apps
5. [x] **Dockerize** — Dockerfile per app + compose.yml, single-command run
   verified end to end (build, healthchecks, review flow)
6. [x] **Docs** — root README with run, test, decisions, and gaps; per app
   READMEs rewritten for the project

> If anything is unclear: make the best guess, document it in the README,
> and keep going.

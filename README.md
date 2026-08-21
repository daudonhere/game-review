# Game Review

A full stack web app for browsing games and sharing reviews. Visitors can
explore a catalog of ten seeded games, read community reviews with average
ratings, and submit their own rating from 1 to 5 stars.

| Part     | Tech                                                              |
| -------- | ----------------------------------------------------------------- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui      |
| Backend  | NestJS 11, TypeScript, class-validator, Swagger                   |
| Storage  | JSON file persistence with automatic seeding                      |
| Testing  | Vitest + Testing Library, Playwright, Jest, Supertest             |
| Infra    | Docker multi stage images, Docker Compose with healthchecks       |

## Repository Layout

```
game-review/
├── compose.yml            Single command orchestration
├── game-frontend/         Next.js app (port 3000)
└── game-backend/          NestJS API (port 3001, prefix /api)
```

## Running From a Fresh Clone

```bash
git clone git@github.com:daudonhere/game-review.git
cd game-review
docker compose up --build
```

That is everything. Compose builds both images, starts the API on port 3001
and the web app on port 3000, seeds the data file on first boot, and waits
for healthchecks before serving traffic.

Prefer running without Docker? Skip to Local Development below and run each
app in its own terminal.

## Quick Start with Docker

```bash
docker compose up --build
```

Then open:

| Service    | URL                            |
| ---------- | ------------------------------ |
| Web app    | http://localhost:3000          |
| REST API   | http://localhost:3001/api/games|
| Swagger UI | http://localhost:3001/api/docs |

Stop the stack with `docker compose down`. Review data survives restarts in
the `backend-data` volume; add `-v` to wipe it.

## Local Development

Requires Node.js 20+ and npm. From the repo root:

Backend first:

```bash
cd game-backend
npm install
npm run start:dev
```

Frontend in a second terminal, from the repo root:

```bash
cd game-frontend
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000. The backend is ready when
http://localhost:3001/api/games returns JSON.

`.env.local` is gitignored and holds `API_BASE_URL` for local runs. Without
it (or with the variable unset) the frontend falls back to built-in mock
data so the UI stays fully functional on its own. Docker deployments skip
this file entirely and receive the variable from compose.

### Environment Variables

| Variable        | App      | Default              | Purpose                          |
| --------------- | -------- | -------------------- | -------------------------------- |
| `API_BASE_URL`  | frontend | unset (mock data)    | Base URL of the NestJS API       |
| `DATA_FILE_PATH`| backend  | `data/db.json`       | JSON storage location            |
| `PORT`          | backend  | `3001`               | HTTP port                        |

## Testing

All 62 tests pass across both apps.

| Suite                  | Command (inside each app) | Count |
| ---------------------- | ------------------------- | ----- |
| Backend unit (Jest)    | `npm test`                | 11    |
| Backend e2e (Supertest)| `npm run test:e2e`        | 12    |
| Frontend unit (Vitest) | `npm test`                | 36    |
| Frontend e2e (Playwright)| `npm run test:e2e`      | 3     |

The Playwright run boots both servers automatically with an isolated backend
data file, so it never touches your local data. Run the suites from inside
`game-backend` or `game-frontend` respectively.

### What Each Suite Covers

**Backend unit (Jest)**

- Games service: lists every game, finds by id, throws NotFound for unknown ids
- Reviews service: filters reviews per game, creates and persists reviews,
  trims whitespace, rejects unknown games
- Storage service: seeds the JSON file on first run, keeps existing data on
  later runs, returns defensive copies

**Backend e2e (Supertest, real HTTP against the app)**

- Full request/response cycle for all four endpoints, including 404 handling
- Validation errors return 400: rating outside 1 to 5, text shorter than ten
  characters, missing reviewer name
- Unknown properties are stripped from payloads
- Created reviews are immediately readable afterwards

**Frontend unit (Vitest + Testing Library)**

- Form validation: required fields, rating boundaries, minimum text length,
  multiple errors collected at once
- Rating helpers: averages, fractional values, date formatting, avatar initials
- API client: mock fallback without `API_BASE_URL`, REST mode with fetch
  stubbing, graceful null on failures, correct POST payload
- StarRating: accessible labels, clamping, base plus fill layers
- GameGrid: card rendering, average rating and review count, letter placeholder
- ReviewForm: renders fields, submits entered values, shows the success state

**Frontend e2e (Playwright, real browsers)**

- Browse the catalog, open a game, submit a review through the form, see it
  appear instantly
- Paginate to page 3, open a game from there, navigate back to page 1
- Unknown game ids render the styled not found page

## API Summary

| Method | Path                          | Description               |
| ------ | ----------------------------- | ------------------------- |
| GET    | `/api/games`                  | List all games            |
| GET    | `/api/games/:id`              | Game detail               |
| GET    | `/api/games/:id/reviews`      | Reviews for a game        |
| POST   | `/api/games/:id/reviews`      | Create a review           |

Interactive docs live at `/api/docs`.

## Technical Decisions and Assumptions

- **JSON file storage** instead of a database, as allowed by the brief. A
  `StorageService` wraps all reads and writes so swapping in Postgres later
  only touches one module.
- **Server side data fetching only.** Every API call happens in React Server
  Components or server actions, so `API_BASE_URL` is a plain runtime env var
  and containers never rebuild just to change the API URL.
- **ISR with instant revalidation.** Detail pages cache for 60 seconds, and
  submitting a review calls `revalidatePath` so the author sees it instantly.
- **Validation on both sides.** class-validator guards the API while zod plus
  shared helpers guard the form.
- **Ratings are integers from 1 to 5**, enforced end to end.
- **Dark only glassmorphism theme** with Orbitron for headings and Poppins
  for body text, matching the requested visual direction.

## What Would Be Improved With More Time

- Real database (Postgres plus Prisma) behind the same service interfaces
- Authentication so users can edit or delete their own reviews
- Search, genre filter, and sorting for the catalog
- Rate limiting and spam protection on the review endpoint
- CI pipeline running lint, typecheck, and every test suite on push
- Coverage thresholds wired into the test scripts

## Not Completed

- Test coverage gating (suites exist and pass, thresholds not enforced)
- Everything else listed under Out of Scope in `TODO.md`: accounts, external
  database, pixel perfect design polish

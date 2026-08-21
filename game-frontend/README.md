# Game Review Frontend

Next.js 16 (App Router) frontend for the Game Review app. Browse games, read
community reviews, and submit your own rating.

Built with TypeScript, Tailwind CSS v4, and shadcn/ui in a dark only
glassmorphism theme (purple and dark gray).

## Features

- **Game catalog**: responsive grid (1 to 4 columns) with cover art, genre,
  platform, and average rating
- **Pagination**: 4 games per page via URL search params
- **Game details**: cover, description, and all community reviews
- **Review form**: name, 1 to 5 star rating, and review text; new reviews
  appear immediately via server actions plus cache revalidation
- **ISR**: pages statically generated and revalidated at most once per minute

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Connecting the backend

The app runs standalone on seed data by default. To consume the NestJS API
instead, copy the example env file and restart:

```bash
cp .env.example .env.local
npm run dev
```

`.env.example` sets `API_BASE_URL=http://localhost:3001/api`. All API calls
happen server side (RSC and server actions), so this variable is read at
runtime and never baked into the client bundle. Docker deployments receive
the variable from compose instead.

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the development server         |
| `npm run build`        | Create an optimized production build |
| `npm start`            | Serve the production build           |
| `npm run lint`         | Run ESLint                           |
| `npx tsc --noEmit`     | Type check without emitting          |
| `npm test`             | Unit tests (Vitest), 36 passing      |
| `npm run test:e2e`     | E2E tests (Playwright), 3 passing    |

The Playwright run boots both apps automatically with an isolated backend
data file.

## Project Structure

```
src/
├── app/                 Routes: catalog, game detail, not found
├── components/          Atomic design: atoms, molecules, organisms
├── lib/                 API client, validation, rating helpers
└── tests setup          vitest.config.ts, e2e/review-flow.spec.ts
```

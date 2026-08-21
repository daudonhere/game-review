# GameReview — Frontend

Next.js (App Router) frontend for the Game Review app. Browse games, read
community reviews, and submit your own rating.

Built with TypeScript, Tailwind CSS v4, and shadcn/ui in a dark-only
glassmorphism theme (purple & dark gray).

## Features

- **Game catalog** — responsive grid (1 → 4 columns) with cover art, genre,
  platform, and average rating
- **Game details** — cover, description, and all community reviews
- **Review form** — name, 1–5 star rating, and review text; new reviews
  appear immediately via server actions + cache revalidation
- **ISR** — pages statically generated and revalidated at most once per minute

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Connecting the backend

The app runs standalone on seed data by default. To consume the NestJS API
instead, set the environment variable before starting:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api npm run dev
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create an optimized production build |
| `npm start`       | Serve the production build           |
| `npm run lint`    | Run ESLint                           |
| `npx tsc --noEmit`| Type-check without emitting          |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout: header/footer, dark-only theme
│   ├── page.tsx             # Game catalog (ISR)
│   ├── not-found.tsx        # Styled 404 page
│   └── games/[id]/
│       ├── page.tsx         # Game detail + reviews (ISR)
│       └── actions.ts       # Server action: submit review + revalidate
├── components/
│   ├── ui/                  # shadcn/ui primitives
│   ├── layout/              # SiteHeader, SiteFooter
│   ├── game/                # GameCard, GameGrid
│   └── review/              # StarRating, ReviewCard, ReviewList, ReviewForm
├── lib/
│   ├── api/
│   │   ├── client.ts        # REST client (falls back to mock repository)
│   │   └── mock-data.ts     # In-memory seed data
│   ├── ratings.ts           # Rating math & formatting helpers
│   ├── validation.ts        # Shared review validation rules
│   └── utils.ts             # cn() class merge helper
└── types/index.ts           # Game, Review, ReviewInput types
```

## Conventions

- Max 300 lines per file; split into components when exceeded
- DRY & atomic component design
- Inline Tailwind classes only

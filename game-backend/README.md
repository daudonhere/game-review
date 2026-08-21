# Game Review API

NestJS 11 REST API for the Game Review app. Serves games and reviews from
JSON file storage and exposes interactive Swagger docs.

## Getting Started

```bash
npm install
npm run start:dev
```

The API listens on http://localhost:3001 with the global prefix `/api`.
On first run the storage file is created and seeded automatically.

## Endpoints

| Method | Path                      | Description        |
| ------ | ------------------------- | ------------------ |
| GET    | `/api/games`              | List all games     |
| GET    | `/api/games/:id`          | Game detail        |
| GET    | `/api/games/:id/reviews`  | Reviews for a game |
| POST   | `/api/games/:id/reviews`  | Create a review    |

Swagger UI: http://localhost:3001/api/docs

## Environment Variables

| Variable         | Default        | Purpose               |
| ---------------- | -------------- | --------------------- |
| `PORT`           | `3001`         | HTTP port             |
| `DATA_FILE_PATH` | `data/db.json` | JSON storage location |

## Scripts

| Command              | Description                        |
| -------------------- | ---------------------------------- |
| `npm run start:dev`  | Watch mode development server      |
| `npm run build`      | Compile to `dist/`                 |
| `npm start`          | Run the compiled build             |
| `npm run lint`       | ESLint                             |
| `npx tsc --noEmit`   | Type check without emitting        |
| `npm test`           | Unit tests (Jest), 11 passing      |
| `npm run test:e2e`   | HTTP e2e tests (Supertest), 12 passing |

## Structure

```
src/
├── games/        Games module (controller, service)
├── reviews/      Reviews module (controller, service, DTO)
├── storage/      JSON persistence with auto seeding
└── main.ts       Bootstrap, CORS, validation pipe, Swagger
```

Review creation validates `reviewerName` (1 to 60 chars), `rating`
(integer 1 to 5), and `text` (10 to 2000 chars) via class-validator.

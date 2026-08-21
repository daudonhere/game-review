import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import request from 'supertest';
import type { Server } from 'node:http';

import { AppModule } from '../src/app.module';
import { Game } from '../src/games/game.model';
import { Review } from '../src/reviews/review.model';

describe('GameReview API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    process.env.DATA_FILE_PATH = join(
      mkdtempSync(join(tmpdir(), 'game-review-e2e-')),
      'db.json',
    );

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/games', () => {
    it('returns the seeded game list', async () => {
      const response = await request(app.getHttpServer() as Server)
        .get('/api/games')
        .expect(200);

      const games = response.body as Game[];
      expect(Array.isArray(games)).toBe(true);
      expect(games).toHaveLength(10);
      expect(typeof games[0].id).toBe('string');
      expect(typeof games[0].title).toBe('string');
    });
  });

  describe('GET /api/games/:id', () => {
    it('returns a single game', async () => {
      const response = await request(app.getHttpServer() as Server)
        .get('/api/games/elden-ring')
        .expect(200);

      expect((response.body as Game).title).toBe('Elden Ring');
    });

    it('returns 404 for an unknown game', async () => {
      await request(app.getHttpServer() as Server)
        .get('/api/games/nope')
        .expect(404);
    });
  });

  describe('GET /api/games/:id/reviews', () => {
    it('returns reviews for the game only', async () => {
      const response = await request(app.getHttpServer() as Server)
        .get('/api/games/elden-ring/reviews')
        .expect(200);

      const reviews = response.body as Review[];
      expect(reviews).toHaveLength(2);
      expect(reviews.every((review) => review.gameId === 'elden-ring')).toBe(
        true,
      );
    });

    it('returns the single review for a sparsely reviewed game', async () => {
      const response = await request(app.getHttpServer() as Server)
        .get('/api/games/witcher-3/reviews')
        .expect(200);

      expect(response.body as Review[]).toHaveLength(1);
    });

    it('returns 404 when the game does not exist', async () => {
      await request(app.getHttpServer() as Server)
        .get('/api/games/nope/reviews')
        .expect(404);
    });
  });

  describe('POST /api/games/:id/reviews', () => {
    const validPayload = {
      reviewerName: 'E2E Runner',
      rating: 5,
      text: 'Submitted by the automated end to end test suite.',
    };

    it('creates a review that is immediately readable', async () => {
      const createdResponse = await request(app.getHttpServer() as Server)
        .post('/api/games/hades/reviews')
        .send(validPayload)
        .expect(201);

      const created = createdResponse.body as Review;
      expect(created).toMatchObject({
        gameId: 'hades',
        reviewerName: 'E2E Runner',
        rating: 5,
      });
      expect(created.id).toBeDefined();
      expect(created.createdAt).toBeDefined();

      const listedResponse = await request(app.getHttpServer() as Server)
        .get('/api/games/hades/reviews')
        .expect(200);

      const listed = listedResponse.body as Review[];
      expect(listed.some((review) => review.id === created.id)).toBe(true);
    });

    it('rejects an out of range rating with 400', async () => {
      await request(app.getHttpServer() as Server)
        .post('/api/games/hades/reviews')
        .send({ ...validPayload, rating: 6 })
        .expect(400);
    });

    it('rejects too short review text with 400', async () => {
      await request(app.getHttpServer() as Server)
        .post('/api/games/hades/reviews')
        .send({ ...validPayload, text: 'short' })
        .expect(400);
    });

    it('rejects a missing reviewer name with 400', async () => {
      await request(app.getHttpServer() as Server)
        .post('/api/games/hades/reviews')
        .send({ rating: 5, text: 'Submitted by the automated test suite.' })
        .expect(400);
    });

    it('strips unknown properties from the payload', async () => {
      const response = await request(app.getHttpServer() as Server)
        .post('/api/games/hades/reviews')
        .send({ ...validPayload, gameId: 'portal-2', id: 'hack' })
        .expect(201);

      const created = response.body as Review;
      expect(created.gameId).toBe('hades');
      expect(created.id).not.toBe('hack');
    });

    it('returns 404 when the game does not exist', async () => {
      await request(app.getHttpServer() as Server)
        .post('/api/games/nope/reviews')
        .send(validPayload)
        .expect(404);
    });
  });
});

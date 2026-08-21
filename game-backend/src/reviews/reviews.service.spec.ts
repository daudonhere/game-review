import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

import { ReviewsService } from './reviews.service';
import { GamesService } from '../games/games.service';
import { StorageService } from '../storage/storage.service';

describe('ReviewsService', () => {
  let reviewsService: ReviewsService;
  let storage: StorageService;

  beforeEach(async () => {
    process.env.DATA_FILE_PATH = join(
      mkdtempSync(join(tmpdir(), 'game-review-')),
      'db.json',
    );

    const moduleRef = await Test.createTestingModule({
      providers: [StorageService, GamesService, ReviewsService],
    }).compile();

    storage = moduleRef.get(StorageService);
    storage.onModuleInit();
    reviewsService = moduleRef.get(ReviewsService);
  });

  describe('findByGame', () => {
    it('returns only reviews belonging to the game', () => {
      const reviews = reviewsService.findByGame('elden-ring');
      expect(reviews).toHaveLength(2);
      expect(reviews.every((review) => review.gameId === 'elden-ring')).toBe(
        true,
      );
    });

    it('throws NotFoundException when the game does not exist', () => {
      expect(() => reviewsService.findByGame('missing-game')).toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    const validInput = {
      reviewerName: 'Tester',
      rating: 4,
      text: 'A solid game with great moments.',
    };

    it('creates a review linked to the game and persists it', () => {
      const created = reviewsService.create('hades', validInput);

      expect(created.gameId).toBe('hades');
      expect(created.reviewerName).toBe('Tester');
      expect(created.rating).toBe(4);
      expect(created.id).toBeDefined();
      expect(created.createdAt).toBeDefined();

      const stored = reviewsService.findByGame('hades');
      expect(stored.some((review) => review.id === created.id)).toBe(true);
      expect(storage.getReviews().length).toBe(14);
    });

    it('trims whitespace from text fields', () => {
      const created = reviewsService.create('hades', {
        ...validInput,
        reviewerName: '  Tester  ',
        text: '  A solid game with great moments.  ',
      });
      expect(created.reviewerName).toBe('Tester');
      expect(created.text).toBe('A solid game with great moments.');
    });

    it('throws NotFoundException when the game does not exist', () => {
      expect(() => reviewsService.create('missing-game', validInput)).toThrow(
        NotFoundException,
      );
    });
  });
});

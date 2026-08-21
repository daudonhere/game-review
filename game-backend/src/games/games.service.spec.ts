import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { randomUUID } from 'crypto';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

import { GamesService } from './games.service';
import { StorageService } from '../storage/storage.service';

describe('GamesService', () => {
  let gamesService: GamesService;
  let storage: StorageService;

  beforeEach(async () => {
    process.env.DATA_FILE_PATH = join(
      mkdtempSync(join(tmpdir(), 'game-review-')),
      'db.json',
    );

    const moduleRef = await Test.createTestingModule({
      providers: [StorageService, GamesService],
    }).compile();

    storage = moduleRef.get(StorageService);
    storage.onModuleInit();
    gamesService = moduleRef.get(GamesService);
  });

  describe('findAll', () => {
    it('returns every seeded game', () => {
      const games = gamesService.findAll();
      expect(games).toHaveLength(10);
      expect(games[0]).toHaveProperty('id');
      expect(games[0]).toHaveProperty('title');
    });
  });

  describe('findById', () => {
    it('returns the matching game', () => {
      const game = gamesService.findById('elden-ring');
      expect(game.title).toBe('Elden Ring');
    });

    it('throws NotFoundException for an unknown id', () => {
      expect(() => gamesService.findById(randomUUID())).toThrow(
        NotFoundException,
      );
    });
  });
});

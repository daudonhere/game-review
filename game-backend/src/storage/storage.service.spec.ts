import { existsSync, mkdtempSync, readFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

import { StorageService } from './storage.service';

describe('StorageService', () => {
  const makeDataPath = () =>
    join(mkdtempSync(join(tmpdir(), 'game-review-')), 'db.json');

  it('seeds the data file when it does not exist', () => {
    const dataPath = makeDataPath();
    process.env.DATA_FILE_PATH = dataPath;

    const storage = new StorageService();
    storage.onModuleInit();

    expect(existsSync(dataPath)).toBe(true);
    expect(storage.getGames()).toHaveLength(10);
    expect(storage.getReviews()).toHaveLength(13);
  });

  it('loads existing data instead of reseeding', () => {
    const dataPath = makeDataPath();
    process.env.DATA_FILE_PATH = dataPath;

    const first = new StorageService();
    first.onModuleInit();
    first.saveReview({
      id: 'extra-1',
      gameId: 'hades',
      reviewerName: 'Persist',
      rating: 3,
      text: 'Checking that this review survives a reload.',
      createdAt: new Date().toISOString(),
    });

    const second = new StorageService();
    second.onModuleInit();

    expect(second.getReviews()).toHaveLength(14);
    const raw = JSON.parse(readFileSync(dataPath, 'utf-8')) as {
      games: unknown[];
      reviews: { id: string }[];
    };
    expect(raw.reviews.some((review) => review.id === 'extra-1')).toBe(true);
  });

  it('returns copies so callers cannot mutate internal state', () => {
    process.env.DATA_FILE_PATH = makeDataPath();

    const storage = new StorageService();
    storage.onModuleInit();

    const games = storage.getGames();
    games.pop();

    expect(storage.getGames()).toHaveLength(10);
  });
});

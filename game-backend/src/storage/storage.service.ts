import { Injectable, OnModuleInit } from '@nestjs/common';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';

import { SEED_DATABASE } from '../data/seed';
import { Game } from '../games/game.model';
import { Review } from '../reviews/review.model';

const DEFAULT_DATA_PATH = resolve(process.cwd(), 'data', 'db.json');

@Injectable()
export class StorageService implements OnModuleInit {
  private games: Game[] = [];
  private reviews: Review[] = [];
  private readonly dataFilePath =
    process.env.DATA_FILE_PATH ?? DEFAULT_DATA_PATH;

  onModuleInit() {
    this.load();
  }

  private load(): void {
    if (existsSync(this.dataFilePath)) {
      const raw = readFileSync(this.dataFilePath, 'utf-8');
      const parsed = JSON.parse(raw) as { games: Game[]; reviews: Review[] };
      this.games = parsed.games;
      this.reviews = parsed.reviews;
      return;
    }
    this.games = SEED_DATABASE.games;
    this.reviews = SEED_DATABASE.reviews;
    this.persist();
  }

  private persist(): void {
    mkdirSync(dirname(this.dataFilePath), { recursive: true });
    writeFileSync(
      this.dataFilePath,
      JSON.stringify({ games: this.games, reviews: this.reviews }, null, 2),
      'utf-8',
    );
  }

  getGames(): Game[] {
    return [...this.games];
  }

  getReviews(): Review[] {
    return [...this.reviews];
  }

  saveReview(review: Review): void {
    this.reviews.push(review);
    this.persist();
  }
}

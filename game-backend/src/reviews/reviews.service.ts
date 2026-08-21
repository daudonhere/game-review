import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { GamesService } from '../games/games.service';
import { StorageService } from '../storage/storage.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { Review } from './review.model';

@Injectable()
export class ReviewsService {
  constructor(
    private readonly storage: StorageService,
    private readonly gamesService: GamesService,
  ) {}

  findByGame(gameId: string): Review[] {
    this.gamesService.findById(gameId);
    return this.storage
      .getReviews()
      .filter((review) => review.gameId === gameId);
  }

  create(gameId: string, dto: CreateReviewDto): Review {
    this.gamesService.findById(gameId);
    const review: Review = {
      id: randomUUID(),
      gameId,
      reviewerName: dto.reviewerName.trim(),
      rating: dto.rating,
      text: dto.text.trim(),
      createdAt: new Date().toISOString(),
    };
    this.storage.saveReview(review);
    return review;
  }
}

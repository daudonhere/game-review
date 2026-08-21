import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

import { CreateReviewDto } from './dto/create-review.dto';
import { Review } from './review.model';
import { ReviewsService } from './reviews.service';

@ApiTags('reviews')
@Controller('games/:gameId/reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  @ApiOperation({ summary: 'List all reviews for a game' })
  @ApiParam({ name: 'gameId', example: 'elden-ring' })
  findByGame(@Param('gameId') gameId: string): Review[] {
    return this.reviewsService.findByGame(gameId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new review for a game' })
  @ApiParam({ name: 'gameId', example: 'hades' })
  create(
    @Param('gameId') gameId: string,
    @Body() dto: CreateReviewDto,
  ): Review {
    return this.reviewsService.create(gameId, dto);
  }
}

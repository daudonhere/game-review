import { Module } from '@nestjs/common';

import { GamesModule } from './games/games.module';
import { ReviewsModule } from './reviews/reviews.module';
import { StorageModule } from './storage/storage.module';

@Module({
  imports: [StorageModule, GamesModule, ReviewsModule],
})
export class AppModule {}

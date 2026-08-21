import { Injectable, NotFoundException } from '@nestjs/common';

import { StorageService } from '../storage/storage.service';
import { Game } from './game.model';

@Injectable()
export class GamesService {
  constructor(private readonly storage: StorageService) {}

  findAll(): Game[] {
    return this.storage.getGames();
  }

  findById(id: string): Game {
    const game = this.storage.getGames().find((entry) => entry.id === id);
    if (!game) {
      throw new NotFoundException(`Game with id "${id}" was not found`);
    }
    return game;
  }
}

import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

import { GamesService } from './games.service';
import { Game } from './game.model';
@ApiTags('games')
@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get()
  @ApiOperation({ summary: 'List all games' })
  findAll(): Game[] {
    return this.gamesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single game by id' })
  @ApiParam({ name: 'id', example: 'elden-ring' })
  findById(@Param('id') id: string): Game {
    return this.gamesService.findById(id);
  }
}

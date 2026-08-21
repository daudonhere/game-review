import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Game {
  @ApiProperty({ example: 'elden-ring' })
  id: string;

  @ApiProperty({ example: 'Elden Ring' })
  title: string;

  @ApiPropertyOptional({ example: 'PC / PlayStation / Xbox' })
  platform?: string;

  @ApiPropertyOptional({ example: 'Action RPG' })
  genre?: string;

  @ApiPropertyOptional({
    example:
      'https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg',
  })
  imageUrl?: string;

  @ApiPropertyOptional({
    example:
      'An open world action RPG set in the Lands Between, crafted by FromSoftware.',
  })
  description?: string;
}

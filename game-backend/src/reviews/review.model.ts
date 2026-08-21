import { ApiProperty } from '@nestjs/swagger';

export class Review {
  @ApiProperty({ example: '9f1c2a34-5b6d-4e7f-8a90-1b2c3d4e5f60' })
  id: string;

  @ApiProperty({ example: 'hades' })
  gameId: string;

  @ApiProperty({ example: 'Rizky' })
  reviewerName: string;

  @ApiProperty({ minimum: 1, maximum: 5, example: 5 })
  rating: number;

  @ApiProperty({
    example:
      'The rare roguelike where dying is fun. Story progression between runs keeps you hooked.',
  })
  text: string;

  @ApiProperty({ format: 'date-time', example: '2026-08-01T12:20:00.000Z' })
  createdAt: string;
}

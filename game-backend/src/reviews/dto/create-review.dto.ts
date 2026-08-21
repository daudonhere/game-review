import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateReviewDto {
  @ApiProperty({ minLength: 1, maxLength: 60, example: 'Daud' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  reviewerName: string;

  @ApiProperty({ minimum: 1, maximum: 5, example: 4 })
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @ApiProperty({
    minLength: 10,
    maxLength: 2000,
    example: 'Great combat and a story that keeps getting better.',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(2000)
  text: string;
}

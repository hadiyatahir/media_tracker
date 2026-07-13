import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { MediaStatus, MediaType } from '../../generated/prisma/client';

export class CreateMediaDto {
  @ApiProperty({ example: 'The Great Gatsby' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ enum: MediaType, example: MediaType.BOOK })
  @IsEnum(MediaType)
  type: MediaType;

  @ApiProperty({ example: 'F. Scott Fitzgerald' })
  @IsString()
  @IsNotEmpty()
  creator: string;

  @ApiProperty({ example: 'Classic Fiction' })
  @IsString()
  @IsNotEmpty()
  genre: string;

  @ApiProperty({ enum: MediaStatus, example: MediaStatus.PLANNED })
  @IsEnum(MediaStatus)
  status: MediaStatus;

  @ApiPropertyOptional({ example: 5, minimum: 1, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10)
  rating?: number;

  @ApiPropertyOptional({ example: 'Want to read this soon.' })
  @IsOptional()
  @IsString()
  notes?: string;
}

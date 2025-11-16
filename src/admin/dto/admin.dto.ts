import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max, IsString } from 'class-validator';

export class AddTimetableDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  courseId: number;

  @ApiProperty({ example: 1, description: '0=Sunday, 6=Saturday' })
  @IsInt()
  @Min(0)
  @Max(6)
  day: number;

  @ApiProperty({ example: '09:00', description: 'Start time in HH:mm format' })
  @IsString()
  start: string;

  @ApiProperty({ example: '11:00', description: 'End time in HH:mm format' })
  @IsString()
  end: string;
}

export class UpdateTimetableDto {
  @ApiProperty({ example: 1, description: '0=Sunday, 6=Saturday' })
  @IsInt()
  @Min(0)
  @Max(6)
  day: number;

  @ApiProperty({ example: '10:00' })
  @IsString()
  start: string;

  @ApiProperty({ example: '12:00' })
  @IsString()
  end: string;
}

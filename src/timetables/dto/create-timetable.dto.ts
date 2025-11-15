import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateTimetableDto {
  @ApiProperty({ example: 1, description: 'Course ID' })
  @IsInt()
  courseId: number;

  @ApiProperty({ example: 'Monday', description: 'Day of the week' })
  @IsString()
  @IsNotEmpty()
  day: string; // <-- keep string from request

  @ApiProperty({ example: '10:00', description: 'Start time (HH:MM)' })
  @IsString()
  @IsNotEmpty()
  startTime: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: '12:00', description: 'End time (HH:MM)' })
  endTime: string;
}

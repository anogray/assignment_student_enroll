import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayNotEmpty, IsNumber, IsNotEmpty, IsInt } from 'class-validator';

export class EnrollDto {
  @ApiProperty({ example: 1, description: 'Student ID to enroll' })
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @ApiProperty({
    example: [1, 3, 5],
    description: 'List of course IDs to enroll the student into',
    type: [Number],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  courseIds: number[];
}

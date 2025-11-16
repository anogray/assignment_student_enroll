import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateCollegeDto {
  @ApiProperty({ example: 'Engineering College' })
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class CoursesByCollegeDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  id: number;
}



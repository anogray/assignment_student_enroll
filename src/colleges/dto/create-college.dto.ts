import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateCollegeDto {
  @ApiProperty({ example: 'Engineering College' })
  @IsString()
  @IsNotEmpty()
  name: string;
}

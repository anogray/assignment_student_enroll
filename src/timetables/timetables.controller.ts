import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TimetablesService } from './timetables.service';
import { CreateTimetableDto } from './dto/create-timetable.dto';

@ApiTags('Timetables')
@Controller('timetables')
export class TimetablesController {
  constructor(private service: TimetablesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a timetable slot for a course' })
  create(@Body() dto: CreateTimetableDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all timetables' })
  findAll() {
    return this.service.findAll();
  }

 @Get('course/:courseId')
  @ApiOperation({ summary: 'Get timetable entries for a course' })
  findByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.service.findByCourse(courseId);
  }
}

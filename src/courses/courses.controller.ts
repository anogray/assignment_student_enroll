import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';

@ApiTags('Courses')
@Controller('courses')
export class CoursesController {
  constructor(private service: CoursesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new course' })
  create(@Body() dto: CreateCourseDto) {
    return this.service.create(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a course by ID' })
  findOne(@Param('id') id: number) {
    return this.service.findOne(id);
  }

  @Get(':id/timetable')
  @ApiOperation({ summary: 'Get all timetable slots for a course' })
  getTimetable(@Param('id') id: number) {
    return this.service.findTimetable(id); // you can create findTimetable in service
  }
}

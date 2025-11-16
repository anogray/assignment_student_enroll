import { Controller, Post, Body, Get, Param, NotFoundException } from '@nestjs/common';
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
  async findOne(@Param('id') id: number) {
    const response =  await this.service.findOne(id);
    if(!response){
       throw new NotFoundException(`Course ID ${id} not found`);
    }
    return response;
  }

  @Get(':id/timetable')
  @ApiOperation({ summary: 'Get all timetable slots for a course' })
  async getTimetable(@Param('id') id: number) {
    return this.service.findTimetable(id); // you can create findTimetable in service
  }
}

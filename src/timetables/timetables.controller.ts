import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TimetablesService } from './timetables.service';

@ApiTags('Timetables')
@Controller('timetables')
export class TimetablesController {
  constructor(private service: TimetablesService) {}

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

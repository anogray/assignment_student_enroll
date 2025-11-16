import { Controller, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { AddTimetableDto, UpdateTimetableDto } from './dto/admin.dto';

@ApiTags('Admin')
@Controller('admin')
export class AdminController {
  constructor(private service: AdminService) {}

  @Post('timetable')
  @ApiOperation({ summary: 'Add a timetable slot for a course' })
  addTimetable(@Body() dto: AddTimetableDto) {
    return this.service.addTimetable(dto.courseId, dto.day, dto.start, dto.end);
  }

  @Patch('timetable/:id')
  @ApiOperation({ summary: 'Update a timetable slot' })
  updateTimetable(@Param('id') id: number, @Body() dto: UpdateTimetableDto) {
    return this.service.updateTimetable(id, dto.day, dto.start, dto.end);
  }

  @Delete('timetable/:id')
  @ApiOperation({ summary: 'Remove a timetable slot' })
  removeTimetable(@Param('id') id: number) {
    return this.service.removeTimetable(id);
  }
}

import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EnrollmentService } from './enrollment.service';
import { EnrollDto } from './dto/enroll.dto';

@ApiTags('Enrollments')
@Controller('enrollments')
export class EnrollmentController {
  constructor(private service: EnrollmentService) {}

  @Post()
  @ApiOperation({ summary: 'Enroll a student into multiple courses' })
  @ApiResponse({ status: 201, description: 'Enrollment successful' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Student or course not found' })
  @ApiResponse({ status: 409, description: 'Timetable clash detected' })
  enroll(@Body() dto: EnrollDto) {
    return this.service.enrollStudentInCourses(dto.studentId, dto.courseIds);
  }
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnrollmentService } from './enrollment.service';
import { EnrollmentController } from './enrollment.controller';
import { Student } from '../students/student.entity';
import { Timetable } from '../timetables/timetable.entity';
import { StudentCourse } from './student-course.entity';
import { Course } from '../courses/courses.entity';


@Module({
imports: [TypeOrmModule.forFeature([Student, Course, Timetable, StudentCourse])],
providers: [EnrollmentService],
controllers: [EnrollmentController]
})
export class EnrollmentModule {}
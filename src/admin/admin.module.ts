import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { Timetable } from '../timetables/timetable.entity';
import { StudentCourse } from 'src/enrollment/student-course.entity';
import { Course } from 'src/courses/courses.entity';
import { AdminController } from './admin.controller';


@Module({
imports: [TypeOrmModule.forFeature([Timetable, StudentCourse, Course])],
providers: [AdminService],
controllers: [AdminController],
})
export class AdminModule {}
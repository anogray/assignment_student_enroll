import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { Timetable } from '../timetables/timetable.entity';
import { StudentCourse } from 'src/enrollment/student-course.entity';


@Module({
imports: [TypeOrmModule.forFeature([Timetable, StudentCourse])],
providers: [AdminService],
})
export class AdminModule {}
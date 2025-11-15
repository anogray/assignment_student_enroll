import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimetablesService } from './timetables.service';
import { TimetablesController } from './timetables.controller';
import { Timetable } from './timetable.entity';
import { Course } from '../courses/courses.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Timetable, Course]),
  ],
  providers: [TimetablesService],
  controllers: [TimetablesController],
})
export class TimetablesModule {}

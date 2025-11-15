import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './courses.entity';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
import { College } from 'src/colleges/college.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Course, College])],
  controllers: [CoursesController],
  providers: [CoursesService],
  exports: [CoursesService],
})
export class CoursesModule {}

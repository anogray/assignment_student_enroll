import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EnrollmentModule } from './enrollment/enrollment.module';
import { TimetablesModule } from './timetables/timetable.module';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';
import { CollegesModule } from './colleges/college.module';

import * as dotenv from 'dotenv';
import { AdminModule } from './admin/admin.module';
dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DB_HOST ?? 'localhost',
        port: Number(process.env.DB_PORT ?? 5432),
        username: process.env.DB_USER ?? 'postgres',
        password: process.env.DB_PASS ?? 'root',
        database: process.env.DB_NAME ?? 'assignment_student_enroll',
        synchronize: false,
        autoLoadEntities: true,
      }),
    }),
    StudentsModule,
    CollegesModule,
    CoursesModule,
    TimetablesModule,
    EnrollmentModule,
    AdminModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

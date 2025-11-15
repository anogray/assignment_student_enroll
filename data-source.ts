import { DataSource } from 'typeorm';
import { College } from './src/colleges/college.entity';
import { Student } from './src/students/student.entity';
import { Course } from './src/courses/courses.entity';
import { Timetable } from './src/timetables/timetable.entity';
import { StudentCourse } from './src/enrollment/student-course.entity';
import * as dotenv from 'dotenv';
dotenv.config();

export const AppDataSource = new DataSource({
type: 'postgres',
host: process.env.DB_HOST || 'localhost',
port: +(process.env.DB_PORT || 5432),
username: process.env.DB_USER || 'postgres',
password: process.env.DB_PASS || 'root',
database: process.env.DB_NAME || 'assignment_student_enroll',
synchronize: false,
logging: false,
entities: [College, Student, Course, Timetable, StudentCourse],
migrations: ['src/migrations/*.ts'],
});
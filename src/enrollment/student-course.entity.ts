import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique, CreateDateColumn } from 'typeorm';
import { Course } from '../courses/courses.entity';
import { Student } from '../students/student.entity';


@Entity('student_courses')
@Unique(['studentId', 'courseId'])
export class StudentCourse {
@PrimaryGeneratedColumn()
id: number;


@ManyToOne(() => Student, s => s.studentCourses, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'student_id' })
student: Student;


@Column({ name: 'student_id' })
studentId: number;


@ManyToOne(() => Course, c => c.studentCourses, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'course_id' })
course: Course;


@Column({ name: 'course_id' })
courseId: number;


@CreateDateColumn({ name: 'created_at' })
createdAt: Date;
}
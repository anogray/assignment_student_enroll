import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { College } from '../colleges/college.entity';
import { StudentCourse } from '../enrollment/student-course.entity';


@Entity('students')
export class Student {
@PrimaryGeneratedColumn()
id: number;


@Column()
name: string;


@ManyToOne(() => College, c => c.students, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'college_id' })
college: College;


@Column({ name: 'college_id' })
collegeId: number;


@OneToMany(() => StudentCourse, sc => sc.student)
studentCourses: StudentCourse[];
}
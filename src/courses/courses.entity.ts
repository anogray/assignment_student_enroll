import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { College } from '../colleges/college.entity';
import { Timetable } from '../timetables/timetable.entity';
import { StudentCourse } from '../enrollment/student-course.entity';


@Entity('courses')
export class Course {
@PrimaryGeneratedColumn()
id: number;


@Column()
code: string;


@Column({ nullable: true })
name: string;


@ManyToOne(() => College, c => c.courses, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'college_id' })
college: College;


@Column({ name: 'college_id' })
collegeId: number;


@OneToMany(() => Timetable, t => t.course, { cascade: true })
timetables: Timetable[];


@OneToMany(() => StudentCourse, sc => sc.course)
studentCourses: StudentCourse[];
}
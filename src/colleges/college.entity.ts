import { Course } from '../courses/courses.entity';
import { Student } from '../students/student.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';


@Entity('colleges')
export class College {
@PrimaryGeneratedColumn()
id: number;


@Column()
name: string;


@OneToMany(() => Student, s => s.college)
students: Student[];


@OneToMany(() => Course, c => c.college)
courses: Course[];
}
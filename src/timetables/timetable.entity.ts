import { Course } from '../courses/courses.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';


@Entity('timetables')
export class Timetable {
@PrimaryGeneratedColumn()
id: number;


@ManyToOne(() => Course, c => c.timetables, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'course_id' })
course: Course;


@Column({ name: 'course_id' })
courseId: number;


@Column({ type: 'smallint', name: 'day_of_week' })
dayOfWeek: number;


@Column({ type: 'time', name: 'start_time' })
startTime: string;


@Column({ type: 'time', name: 'end_time' })
endTime: string;
}
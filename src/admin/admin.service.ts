import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, DataSource } from 'typeorm';
import { Timetable } from '../timetables/timetable.entity';
import { StudentCourse } from 'src/enrollment/student-course.entity';
import { Course } from 'src/courses/courses.entity';

function timesOverlap(startA: string, endA: string, startB: string, endB: string): boolean {
  return startA < endB && startB < endA;
}

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Timetable) private ttRepo: Repository<Timetable>,
    @InjectRepository(StudentCourse) private scRepo: Repository<StudentCourse>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    private dataSource: DataSource,
  ) {}

  // Add a new timetable slot
  async addTimetable(courseId: number, day: number, start: string, end: string) {
    if (!(day >= 0 && day <= 6)) throw new BadRequestException('Invalid day');
    if (!(start < end)) throw new BadRequestException('start_time must be before end_time');

    const course = await this.courseRepo.findOne({ where: { id: courseId } });
    if (!course) throw new NotFoundException(`Course ID ${courseId} not found`);

    // Check for existing overlap for this course
    const existing = await this.ttRepo.find({ where: { courseId, dayOfWeek: day } });
    for (const t of existing) {
      if (timesOverlap(start, end, t.startTime, t.endTime)) {
        throw new ConflictException('New timetable overlaps with existing slot for this course');
      }
    }

    const newEntry = this.ttRepo.create({ courseId, dayOfWeek: day, startTime: start, endTime: end });
    return this.ttRepo.save(newEntry);
  }

  // Update an existing timetable slot
  async updateTimetable(entryId: number, newDay: number, newStart: string, newEnd: string) {
    if (!(newDay >= 0 && newDay <= 6)) throw new BadRequestException('Invalid day');
    if (!(newStart < newEnd)) throw new BadRequestException('start_time must be before end_time');

    return this.dataSource.transaction(async (manager) => {
      const entry = await manager.findOne(Timetable, { where: { id: entryId } });
      if (!entry) throw new NotFoundException('Timetable entry not found');

      const courseId = entry.courseId;

      // Check for overlap in same course
      const sameCourseSlots = await manager.find(Timetable, { where: { courseId, dayOfWeek: newDay } });
      for (const slot of sameCourseSlots) {
        if (slot.id !== entryId && timesOverlap(newStart, newEnd, slot.startTime, slot.endTime)) {
          throw new ConflictException('Updated slot overlaps with another timetable slot for this course');
        }
      }

      // Check for clashes with enrolled students in other courses
      const enrollments = await manager.find(StudentCourse, { where: { courseId } });
      const studentIds = enrollments.map(e => e.studentId);

      if (studentIds.length > 0) {
        const otherEnrollments = await manager
          .createQueryBuilder(StudentCourse, 'sc')
          .where('sc.student_id IN (:...sids)', { sids: studentIds })
          .andWhere('sc.course_id != :cid', { cid: courseId })
          .getMany();

        const otherCourseIds = otherEnrollments.map(e => e.courseId);

        const otherTimetables: Timetable[] = otherCourseIds.length > 0
          ? await manager.find(Timetable, { where: { courseId: In(otherCourseIds) } })
          : [];

        for (const ot of otherTimetables) {
          if (ot.dayOfWeek === newDay && timesOverlap(newStart, newEnd, ot.startTime, ot.endTime)) {
            throw new ConflictException(
              `Timetable update would clash with existing enrolled timetable for course ${ot.courseId}`,
            );
          }
        }
      }

      entry.dayOfWeek = newDay;
      entry.startTime = newStart;
      entry.endTime = newEnd;
      await manager.save(entry);

      return { message: 'Timetable updated successfully' };
    });
  }

  // Remove a timetable slot
  async removeTimetable(entryId: number) {
    const entry = await this.ttRepo.findOne({ where: { id: entryId } });
    if (!entry) throw new NotFoundException('Timetable entry not found');

    const enrollments = await this.scRepo.find({ where: { courseId: entry.courseId } });
    if (enrollments.length > 0) {
      throw new ConflictException('Cannot remove timetable slot; students are already enrolled');
    }

    await this.ttRepo.remove(entry);
    return { message: 'Timetable slot removed successfully' };
  }
}

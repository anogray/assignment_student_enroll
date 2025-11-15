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

function timesOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string,
): boolean {
  return startA < endB && startB < endA;
}

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Timetable) private ttRepo: Repository<Timetable>,
    @InjectRepository(StudentCourse) private scRepo: Repository<StudentCourse>,
    private dataSource: DataSource,
  ) {}

  async updateTimetable(
    entryId: number,
    newDay: number,
    newStart: string,
    newEnd: string,
  ) {
    if (!(newDay >= 0 && newDay <= 6))
      throw new BadRequestException('day_of_week must be 0..6');
    if (!(newStart < newEnd))
      throw new BadRequestException('start_time must be before end_time');

    return await this.dataSource.transaction(async (manager) => {
      const entry = await manager.findOne(Timetable, {
        where: { id: entryId },
      });
      if (!entry) throw new NotFoundException('Timetable entry not found');

      const courseId = entry.courseId;

      const enrollments = await manager.find(StudentCourse, {
        where: { courseId },
      });
      const studentIds = enrollments.map((e) => e.studentId);
      if (studentIds.length === 0) {
        entry.dayOfWeek = newDay;
        entry.startTime = newStart;
        entry.endTime = newEnd;
        await manager.save(entry);
        return { message: 'Timetable updated - no enrolled students' };
      }

      const otherEnrollments = await manager
        .createQueryBuilder(StudentCourse, 'sc')
        .where('sc.student_id IN (:...sids)', { sids: studentIds })
        .andWhere('sc.course_id != :cid', { cid: courseId })
        .getMany();

      const otherCourseIds = otherEnrollments.map((e) => e.courseId);
      const otherTimetables: Timetable[] =
        otherCourseIds.length > 0
          ? await manager.find(Timetable, {
              where: { courseId: In(otherCourseIds) },
            })
          : [];

      for (const ot of otherTimetables) {
        if (
          ot.dayOfWeek === newDay &&
          timesOverlap(newStart, newEnd, ot.startTime, ot.endTime)
        ) {
          throw new ConflictException(
            `Timetable update would clash with existing enrolled timetable for course ${ot.courseId}`,
          );
        }
      }

      entry.dayOfWeek = newDay;
      entry.startTime = newStart;
      entry.endTime = newEnd;
      await manager.save(entry);
      return { message: 'Timetable updated successfully' };
    });
  }
}

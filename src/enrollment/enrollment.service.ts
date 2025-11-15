import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Course } from 'src/courses/courses.entity';
import { Student } from 'src/students/student.entity';
import { DataSource, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Timetable } from 'src/timetables/timetable.entity';
import { StudentCourse } from './student-course.entity';

function timesOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string,
): boolean {
  return startA < endB && startB < endA;
}

@Injectable()
export class EnrollmentService {
  constructor(
    @InjectRepository(Student) private studentRepo: Repository<Student>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    @InjectRepository(Timetable) private timetableRepo: Repository<Timetable>,
    @InjectRepository(StudentCourse)
    private studentCourseRepo: Repository<StudentCourse>,
    private dataSource: DataSource,
  ) {}

  async enrollStudentInCourses(studentId: number, courseIds: number[]) {
    if (!courseIds || courseIds.length === 0)
      throw new BadRequestException('courseIds must be a non-empty array');

    return await this.dataSource.transaction(async (manager) => {
      const student = await manager.findOne(Student, {
        where: { id: studentId },
      });
      if (!student) throw new NotFoundException('Student not found');

      const courses = await manager.findBy(Course, { id: In(courseIds) });
      if (courses.length !== courseIds.length)
        throw new NotFoundException('One or more courses not found');

      const mismatched = courses.find((c) => c.collegeId !== student.collegeId);
      if (mismatched)
        throw new ConflictException(
          'All courses must belong to the same college as the student',
        );

      const selectedTimetables = await manager.find(Timetable, {
        where: { courseId: In(courseIds) },
      });

      const existingEnrollments = await manager.find(StudentCourse, {
        where: { studentId },
      });
      const existingCourseIds = existingEnrollments.map((e) => e.courseId);
      const existingTimetables =
        existingCourseIds.length > 0
          ? await manager.find(Timetable, {
              where: { courseId: In(existingCourseIds) },
            })
          : [];

      for (let i = 0; i < selectedTimetables.length; i++) {
        for (let j = i + 1; j < selectedTimetables.length; j++) {
          const a = selectedTimetables[i];
          const b = selectedTimetables[j];
          if (a.courseId === b.courseId) continue;
          if (
            a.dayOfWeek === b.dayOfWeek &&
            timesOverlap(a.startTime, a.endTime, b.startTime, b.endTime)
          ) {
            throw new ConflictException(
              `Timetable clash between selected courses ${a.courseId} and ${b.courseId}`,
            );
          }
        }
      }

      for (const sel of selectedTimetables) {
        for (const ex of existingTimetables) {
          if (
            sel.dayOfWeek === ex.dayOfWeek &&
            timesOverlap(sel.startTime, sel.endTime, ex.startTime, ex.endTime)
          ) {
            throw new ConflictException(
              `Selected course ${sel.courseId} clashes with already enrolled course ${ex.courseId}`,
            );
          }
        }
      }

      const toInsert: StudentCourse[] = [];
      const alreadyEnrolledSet = new Set(existingCourseIds);
      for (const cid of courseIds) {
        if (alreadyEnrolledSet.has(cid)) continue;
        const sc = new StudentCourse();
        sc.studentId = studentId;
        sc.courseId = cid;
        toInsert.push(sc);
      }

      if (toInsert.length === 0)
        return { message: 'No new enrollments - already enrolled' };

      await manager.save(StudentCourse, toInsert);
      return {
        message: 'Enrolled successfully',
        enrolledCount: toInsert.length,
      };
    });
  }
}

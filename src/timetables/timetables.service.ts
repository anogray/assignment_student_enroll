import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Timetable } from './timetable.entity';
import { Course } from '../courses/courses.entity';
import { CreateTimetableDto } from './dto/create-timetable.dto';

@Injectable()
export class TimetablesService {
  constructor(
    @InjectRepository(Timetable)
    private repo: Repository<Timetable>,

    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
  ) {}

  async create(dto: CreateTimetableDto) {
    const course = await this.courseRepo.findOne({
      where: { id: dto.courseId },
    });

    if (!course) {
      throw new NotFoundException(`Course ID ${dto.courseId} not found`);
    }

    const dayMap = {
      sunday: 0,
      monday: 1,
      tuesday: 2,
      wednesday: 3,
      thursday: 4,
      friday: 5,
      saturday: 6,
    };

    const dayOfWeek = dayMap[dto.day.toLowerCase()];
    if (dayOfWeek === undefined) {
      throw new BadRequestException(`Invalid day: ${dto.day}`);
    }

    // Check for overlapping timetable
    const overlapping = await this.repo
      .createQueryBuilder('t')
      .where('t.course_id = :courseId AND t.day_of_week = :dayOfWeek', {
        courseId: dto.courseId,
        dayOfWeek,
      })
      .andWhere('(:startTime < t.end_time AND :endTime > t.start_time)', {
        startTime: dto.startTime,
        endTime: dto.endTime,
      })
      .getOne();

    if (overlapping) {
      throw new ConflictException(
        `Timetable clash with course ${course.code} from ${overlapping.startTime} to ${overlapping.endTime}`,
      );
    }

    const t = this.repo.create({
      course,
      startTime: dto.startTime,
      endTime: dto.endTime,
      dayOfWeek,
    });

    return this.repo.save(t);
  }

  findAll() {
    return this.repo.find({ relations: ['course'] });
  }

  async findByCourse(courseId: number) {
    const resp = await this.repo.find({
      where: { course: { id: courseId } },
      relations: ['course'],
    });

    if(!resp){
    throw new ConflictException('Cannot find course');
    }

    return resp;
  }
}

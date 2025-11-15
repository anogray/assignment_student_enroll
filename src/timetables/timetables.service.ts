import { Injectable, NotFoundException } from '@nestjs/common';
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
  const course = await this.courseRepo.findOne({ where: { id: dto.courseId } });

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
    throw new Error(`Invalid day: ${dto.day}`);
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

  findByCourse(courseId: number) {
    return this.repo.find({
      where: { course: { id: courseId } },
      relations: ['course'],
    });
  }
}

import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './courses.entity';
import { Repository } from 'typeorm';
import { CreateCourseDto } from './dto/create-course.dto';
import { College } from 'src/colleges/college.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private repo: Repository<Course>,
    @InjectRepository(College)
    private collegeRepo: Repository<College>,
  ) {}

  async create(dto: CreateCourseDto) {
    const college = await this.collegeRepo.findOne({
      where: { id: dto.collegeId },
    });
    if (!college)
      throw new NotFoundException(`College ID ${dto.collegeId} not found`);

    // Check if course code already exists for this college
    const existing = await this.repo.findOne({
      where: { code: dto.code, college: { id: dto.collegeId } },
    });
    if (existing) {
      throw new ConflictException(
        `Course with code ${dto.code} already exists in this college`,
      );
    }

    const course = this.repo.create({
      code: dto.code,
      name: dto.name,
      college,
    });
    return this.repo.save(course);
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['college', 'timetables', 'studentCourses'],
    });
  }

  async findTimetable(courseId: number) {
    const course = await this.repo.findOne({
      where: { id: courseId },
      relations: ['timetables'],
    });

    if (!course) throw new NotFoundException('Course not found');

    return course.timetables;
  }
}

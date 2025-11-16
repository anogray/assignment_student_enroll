import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private repo: Repository<Student>,
  ) {}

  create(dto: { name: string; collegeId: number }) {
    const student = this.repo.create(dto);
    return this.repo.save(student);
  }

  findAll() {
    return this.repo.find({
      relations: ['college', 'studentCourses', 'studentCourses.course'],
    });
  }

  async findOne(id: number) {
    const response = await this.repo.findOne({
      where: { id },
      relations: ['college', 'studentCourses', 'studentCourses.course'],
    });
    if (!response) {
      throw new ConflictException(
        'No student found',
      );
    }

    return response;
  }
}

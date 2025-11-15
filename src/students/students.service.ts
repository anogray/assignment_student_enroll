import { Injectable } from '@nestjs/common';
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

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['college', 'studentCourses', 'studentCourses.course'],
    });
  }
}

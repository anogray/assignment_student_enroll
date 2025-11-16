import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { College } from './college.entity';
import { Repository } from 'typeorm';
import {
  CoursesByCollegeDto,
  CreateCollegeDto,
} from './dto/create-college.dto';

@Injectable()
export class CollegesService {
  constructor(
    @InjectRepository(College)
    private repo: Repository<College>,
  ) {}

  create(dto: CreateCollegeDto) {
    const college = this.repo.create(dto);
    return this.repo.save(college);
  }

  async coursesByCollege(id: number) {
    const response = await this.repo.findOne({
      where: { id: id },
      relations: ['students', 'courses'],
    });
    if (!response) throw new NotFoundException('College not found');
    return response;
  }

  findAll() {
    return this.repo.find({ relations: ['students', 'courses'] });
  }
}

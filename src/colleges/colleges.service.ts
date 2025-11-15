import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { College } from './college.entity';
import { Repository } from 'typeorm';
import { CreateCollegeDto } from './dto/create-college.dto';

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

  findAll() {
    return this.repo.find({ relations: ['students', 'courses'] });
  }
}

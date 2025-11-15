import { Controller, Post, Body, Get } from '@nestjs/common';
import { CollegesService } from './colleges.service';
import { CreateCollegeDto } from './dto/create-college.dto';

@Controller('colleges')
export class CollegesController {
  constructor(private service: CollegesService) {}

  @Post()
  create(@Body() dto: CreateCollegeDto) {
    return this.service.create(dto);
  }

  @Get()
  list() {
    return this.service.findAll();
  }
}

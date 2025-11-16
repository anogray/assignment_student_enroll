import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { CollegesService } from './colleges.service';
import { CreateCollegeDto } from './dto/create-college.dto';

@Controller('colleges')
export class CollegesController {
  constructor(private service: CollegesService) {}

  @Post()
  create(@Body() dto: CreateCollegeDto) {
    return this.service.create(dto);
  }

  @Get(":id")
  collegeCourses(@Param('id') id: number) {
    return this.service.coursesByCollege(id);
  }

  @Get()
  list() {
    return this.service.findAll();
  }
}

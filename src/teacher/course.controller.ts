import { Controller, Post, Get, Param, Body, Patch, Delete } from '@nestjs/common';
import { CourseService } from './course.service';

@Controller('courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post(':teacherId')
  create(
    @Param('teacherId') teacherId: string,
    @Body() body: any,
  ) {
    return this.courseService.createCourse(teacherId, body);
  }

  @Get()
  getAll() {
    return this.courseService.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.courseService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.courseService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.courseService.remove(id);
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseEntity } from './entities/course.entity';
import { TeacherEntity } from './entities/teacher.entity';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(CourseEntity)
    private courseRepo: Repository<CourseEntity>,

    @InjectRepository(TeacherEntity)
    private teacherRepo: Repository<TeacherEntity>,
  ) {}

  async createCourse(teacherId: string, data: any) {
    const teacher = await this.teacherRepo.findOne({ where: { id: teacherId } });
    if (!teacher) throw new NotFoundException('Teacher not found');

    const course = this.courseRepo.create({ ...data, teacher });
    return this.courseRepo.save(course);
  }

  findAll() {
    return this.courseRepo.find({ relations: ['teacher'] });
  }

  async findOne(id: string) {
    const course = await this.courseRepo.findOne({
      where: { id },
      relations: ['teacher'],
    });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async update(id: string, data: any) {
    const course = await this.findOne(id);
    Object.assign(course, data);
    return this.courseRepo.save(course);
  }

  async remove(id: string) {
    const result = await this.courseRepo.delete(id);
    if (!result.affected) throw new NotFoundException('Course not found');
    return { message: 'Course deleted' };
  }
}

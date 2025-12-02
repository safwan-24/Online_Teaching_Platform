import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TeacherProfileEntity } from './entities/teacher-profile.entity';
import { CourseEntity } from './entities/course.entity';
import { TeacherEntity } from './entities/teacher.entity';

import { TeacherProfileService } from './teacher-profile.service';
import { CourseService } from './course.service';

import { TeacherProfileController } from './teacher-profile.controller';
import { CourseController } from './course.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TeacherEntity,
      TeacherProfileEntity,
      CourseEntity,
    ]),
  ],
  controllers: [TeacherProfileController, CourseController],
  providers: [TeacherProfileService, CourseService],
})
export class TeacherRelationsModule {}

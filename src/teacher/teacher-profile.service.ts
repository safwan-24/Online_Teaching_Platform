import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TeacherProfileEntity } from '../teacher/entities/teacher-profile.entity';
import { TeacherEntity } from '../teacher/entities/teacher.entity';

@Injectable()
export class TeacherProfileService {
  constructor(
    @InjectRepository(TeacherProfileEntity)
    private profileRepo: Repository<TeacherProfileEntity>,

    @InjectRepository(TeacherEntity)
    private teacherRepo: Repository<TeacherEntity>,
  ) {}

  async createProfile(teacherId: string, data: any) {
    const teacher = await this.teacherRepo.findOne({ where: { id: teacherId } });
    if (!teacher) throw new NotFoundException('Teacher not found');

    const profile = this.profileRepo.create({ ...data, teacher });
    return this.profileRepo.save(profile);
  }

  findAll() {
    return this.profileRepo.find({ relations: ['teacher'] });
  }

  async findOne(id: number) {
    const profile = await this.profileRepo.findOne({
      where: { id },
      relations: ['teacher'],
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async update(id: number, data: any) {
    const profile = await this.findOne(id);
    Object.assign(profile, data);
    return this.profileRepo.save(profile);
  }

  async remove(id: number) {
    const result = await this.profileRepo.delete(id);
    if (!result.affected) throw new NotFoundException('Profile not found');
    return { message: 'Profile deleted' };
  }
}

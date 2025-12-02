import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { TeacherEntity } from './entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(TeacherEntity)
    private teacherRepo: Repository<TeacherEntity>,
  ) {}

  async create(data: CreateTeacherDto) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const phoneNumber = Number(data.phone);
    const newTeacher = this.teacherRepo.create({
      ...data,
      password: hashedPassword,
      phone: phoneNumber,
    });
    return this.teacherRepo.save(newTeacher);
  }

  async findAll() {
    return this.teacherRepo.find();
  }

  async findById(id: string) {
    const teacher = await this.teacherRepo.findOne({ where: { id } });
    if (!teacher) throw new NotFoundException('Teacher not found');
    return teacher;
  }

  async findByEmail(email: string) {
    return this.teacherRepo.findOne({ where: { email } });
  }

  async findByGender(gender: string) {
    return this.teacherRepo.find({ where: { gender } });
  }

  async findByPhone(phone: number) {
    return this.teacherRepo.find({ where: { phone } });
  }

  async findNullFullName() {
    return this.teacherRepo.find({ where: { fullName: IsNull() } });
  }

  async updatePhone(id: string, phone: number) {
    const teacher = await this.findById(id);
    teacher.phone = phone;
    return this.teacherRepo.save(teacher);
  }

  async updatePartial(id: string, data: UpdateTeacherDto) {
    const teacher = await this.findById(id);

    if (data.phone) teacher.phone = Number(data.phone);

    Object.assign(teacher, data);
    return this.teacherRepo.save(teacher);
  }

  async updateFull(id: string, data: CreateTeacherDto) {
    const teacher = await this.findById(id);
    const updated = { ...data, phone: Number(data.phone) };
    Object.assign(teacher, updated);
    return this.teacherRepo.save(teacher);
  }

  async remove(id: string) {
    const result = await this.teacherRepo.delete(id);
    if (result.affected === 0)
      throw new NotFoundException('Teacher not found');

    return { message: 'Teacher removed successfully' };
  }
}

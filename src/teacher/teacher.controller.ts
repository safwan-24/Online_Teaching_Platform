import {
  Controller, Get, Post, Patch, Put, Delete,
  Param, Body, ValidationPipe, UsePipes, UseGuards
} from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
@Controller('teachers')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}


  // Create
  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  create(@Body() body: CreateTeacherDto) {
    return this.teacherService.create(body);
  }
    @UseGuards(JwtAuthGuard)
  // Get all
  @Get()
  getAll() {
    return this.teacherService.findAll();
  }

  // Get by ID
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.teacherService.findById(id);
  }

  // Get users with NULL fullName
  @Get('fullname/null')
  getNullFullName() {
    return this.teacherService.findNullFullName();
  }

  // Get by email
  @Get('email/:email')
  getByEmail(@Param('email') email: string) {
    return this.teacherService.findByEmail(email);
  }

  // Get by gender
  @Get('gender/:gender')
  getByGender(@Param('gender') gender: string) {
    return this.teacherService.findByGender(gender);
  }

  // Get by phone
  @Get('phone/:phone')
  getByPhone(@Param('phone') phone: number) {
    return this.teacherService.findByPhone(phone);
  }

  // Update only phone
  @Patch(':id/phone')
  updatePhone(@Param('id') id: string, @Body('phone') phone: number) {
    return this.teacherService.updatePhone(id, phone);
  }

  // Partial Update
  @Patch(':id')
  updatePartial(@Param('id') id: string, @Body() body: UpdateTeacherDto) {
    return this.teacherService.updatePartial(id, body);
  }

  // Full update
  @Put(':id')
  updateFull(@Param('id') id: string, @Body() body: CreateTeacherDto) {
    return this.teacherService.updateFull(id, body);
  }

  // Delete
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.teacherService.remove(id);
  }
}

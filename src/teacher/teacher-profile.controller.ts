import { Controller, Post, Get, Param, Body, Patch, Delete } from '@nestjs/common';
import { TeacherProfileService } from './teacher-profile.service';

@Controller('profiles')
export class TeacherProfileController {
  constructor(private readonly profileService: TeacherProfileService) {}

  @Post(':teacherId')
  create(
    @Param('teacherId') teacherId: string,
    @Body() body: any,
  ) {
    return this.profileService.createProfile(teacherId, body);
  }

  @Get()
  getAll() {
    return this.profileService.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: number) {
    return this.profileService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.profileService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.profileService.remove(id);
  }
}

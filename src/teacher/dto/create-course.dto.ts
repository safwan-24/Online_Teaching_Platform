// create-course.dto.ts
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseDto {
  @IsNotEmpty()
  @IsString()
  courseName: string;

  @IsOptional()
  @IsString()
  description?: string;
}

import {
  IsString,
  IsEmail,
  Matches,
  MinLength,
  IsIn,
  IsNumberString,
  IsOptional,
} from 'class-validator';

export class CreateTeacherDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsEmail({}, { message: 'Invalid email format' })
  @Matches(/@aiub\.edu$/, { message: 'Email must end with aiub.edu domain' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
  password: string;

  @IsIn(['male', 'female'], { message: 'Gender must be male or female' })
  gender: string;

  @IsNumberString({}, { message: 'Phone number must contain only digits' })
  phone: string;

  @IsOptional()
  isActive?: boolean;
}

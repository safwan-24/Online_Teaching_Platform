import {
  IsString,
  IsEmail,
  Matches,
  MinLength,
  IsIn,
  IsNumberString,
  IsOptional,
} from 'class-validator';

export class UpdateTeacherDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsEmail()
  @Matches(/@aiub\.edu$/, { message: 'Email must end with aiub.edu domain' })
  email?: string;

  @IsOptional()
  @MinLength(6)
  @Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
  password?: string;

  @IsOptional()
  @IsIn(['male', 'female'])
  gender?: string;

  @IsOptional()
  @IsNumberString()
  phone?: string;

  @IsOptional()
  isActive?: boolean;
}

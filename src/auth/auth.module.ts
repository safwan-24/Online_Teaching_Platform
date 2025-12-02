import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { TeacherEntity } from '../teacher/entities/teacher.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([TeacherEntity]),
    JwtModule.register({
      secret: 'SECRET_KEY', // replace with env variable
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}

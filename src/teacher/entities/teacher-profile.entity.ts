import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { TeacherEntity } from './teacher.entity';

@Entity('teacher_profiles')
export class TeacherProfileEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  bio: string;

  @OneToOne(() => TeacherEntity, (teacher) => teacher.profile, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  teacher: TeacherEntity;
}

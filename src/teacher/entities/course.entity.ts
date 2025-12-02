import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { TeacherEntity } from './teacher.entity';

@Entity('courses')
export class CourseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  courseName: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => TeacherEntity, (teacher) => teacher.courses, {
    onDelete: 'SET NULL',
  })
  teacher: TeacherEntity;
}

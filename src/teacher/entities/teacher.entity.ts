import {  } from 'typeorm';
import { Entity, Column, PrimaryColumn, BeforeInsert, OneToMany, OneToOne } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { TeacherProfileEntity } from './teacher-profile.entity';
import { CourseEntity } from './course.entity';
@Entity('teachers')
export class TeacherEntity {
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateId() {
    this.id = uuid();
  }

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'varchar', length: 150, nullable: true })
  fullName: string | null;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'varchar', length: 10 })
  gender: string;

  @Column({ type: 'bigint', unsigned: true })
  phone: number;

  @OneToOne(() => TeacherProfileEntity, (profile) => profile.teacher)
  profile: TeacherProfileEntity;

  @OneToMany(() => CourseEntity, (course) => course.teacher)
  courses: CourseEntity[];

}

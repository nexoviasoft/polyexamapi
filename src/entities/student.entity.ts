import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { User } from './user.entity.js';

import { StudentExam } from './student-exam.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';

@Entity()
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  institute: string;

  @Column({ nullable: true })
  department: string;

  @Column({ nullable: true })
  photo: string;

  @Column({ default: 1 })
  freeExamsRemaining: number;

  @OneToMany(() => StudentExam, (se) => se.student)
  exams: StudentExam[];

  @ManyToMany(() => Candidatetype, (candidateType) => candidateType.students)
  @JoinTable({ name: 'student_candidate_types' })
  candidateTypes: Candidatetype[];
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Subject } from '../../subject/entities/subject.entity.js';
import { Candidatetype } from '../../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../../entities/teacher.entity.js';
import { Exam } from '../../entities/exam.entity.js';

@Entity('chapters')
export class Chapter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @ManyToOne(() => Subject, (subject) => subject.chapters)
  subject: Subject;

  @ManyToOne(() => Candidatetype, (candidateType) => candidateType.chapters)
  candidateType: Candidatetype;

  @ManyToOne(() => Teacher, (teacher) => teacher.chapters)
  teacher: Teacher;

  @OneToMany(() => Exam, (exam) => exam.chapter)
  exams: Exam[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ExamType } from '../../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../../entities/teacher.entity.js';
import { Chapter } from '../../chapter/entities/chapter.entity.js';
import { ModelTest } from '../../modeltest/entities/modeltest.entity.js';
import { Exam } from '../../entities/exam.entity.js';

@Entity('subjects')
export class Subject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 0 })
  price: number; // in paisa

  @Column({ default: true })
  isFree: boolean;

  @Column({ default: false })
  isPublic: boolean;

  @ManyToOne(() => ExamType, (examType) => examType.subjects)
  examType: ExamType;

  @ManyToOne(() => Candidatetype, (candidateType) => candidateType.subjects)
  candidateType: Candidatetype;

  @ManyToOne(() => Teacher, (teacher) => teacher.subjects)
  teacher: Teacher;

  @OneToMany(() => Chapter, (chapter) => chapter.subject)
  chapters: Chapter[];

  @OneToMany(() => ModelTest, (modelTest) => modelTest.subject)
  modelTests: ModelTest[];

  @OneToMany(() => Exam, (exam) => exam.subject)
  exams: Exam[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

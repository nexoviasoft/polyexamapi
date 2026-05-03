import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Teacher } from './teacher.entity.js';
import { ExamQuestion } from './exam-question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Chapter } from '../chapter/entities/chapter.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

export enum ExamStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
}

@Entity()
export class Exam {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ExamStatus,
    default: ExamStatus.DRAFT,
  })
  status: ExamStatus;

  @Column({ default: 0 })
  price: number; // in paisa

  @Column({ default: true })
  isFree: boolean;

  @Column({ default: 0 })
  totalQuestions: number;

  @Column({ default: 20 })
  durationMinutes: number;

  @Column({ nullable: true })
  passMark: number;

  @ManyToOne(() => Teacher, (teacher) => teacher.exams)
  teacher: Teacher;

  @OneToMany(() => ExamQuestion, (eq) => eq.exam, { cascade: true })
  examQuestions: ExamQuestion[];

  @ManyToOne(() => Subject, (subject) => subject.exams, { nullable: true })
  subject: Subject;

  @ManyToOne(() => Chapter, (chapter) => chapter.exams, { nullable: true })
  chapter: Chapter;

  @ManyToOne(() => ModelTest, (modelTest) => modelTest.exams, { nullable: true })
  modelTest: ModelTest;

  @CreateDateColumn()
  createdAt: Date;
}

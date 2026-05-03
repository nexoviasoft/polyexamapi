import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Teacher } from './teacher.entity.js';
import { Question } from './question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

@Entity()
export class QuestionBank {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => Teacher, (teacher) => teacher.questionBanks)
  teacher: Teacher;

  @ManyToOne(() => Subject, { nullable: true })
  subject: Subject | null;

  @ManyToOne(() => ModelTest, { nullable: true })
  modelTest: ModelTest | null;

  @OneToMany(() => Question, (question) => question.questionBank)
  questions: Question[];

  @Column({ default: false })
  isPublic: boolean;

  @CreateDateColumn()
  createdAt: Date;

  questionCount?: number;
}

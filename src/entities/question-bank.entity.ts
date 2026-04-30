import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Teacher } from './teacher.entity.js';
import { Question } from './question.entity.js';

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

  @OneToMany(() => Question, (question) => question.questionBank)
  questions: Question[];

  @Column({ default: false })
  isPublic: boolean;

  @CreateDateColumn()
  createdAt: Date;

  questionCount?: number;
}

import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity.js';
import { QuestionBank } from './question-bank.entity.js';
import { Question } from './question.entity.js';
import { Exam } from './exam.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Chapter } from '../chapter/entities/chapter.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

@Entity()
export class Teacher {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  education: string;

  @Column({ nullable: true })
  platformName: string;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  photo: string;

  @Column({
    type: 'bigint', default: 0, transformer: {
      to: (value: number) => value,
      from: (value: string) => parseInt(value, 10),
    }
  })
  totalEarnings: number;

  @Column({ default: false })
  isApproved: boolean;

  @OneToMany(() => QuestionBank, (bank) => bank.teacher)
  questionBanks: QuestionBank[];

  @OneToMany(() => Question, (question) => question.teacher)
  questions: Question[];

  @OneToMany(() => Exam, (exam) => exam.teacher)
  exams: Exam[];

  @OneToMany(() => Subject, (subject) => subject.teacher)
  subjects: Subject[];

  @OneToMany(() => Chapter, (chapter) => chapter.teacher)
  chapters: Chapter[];

  @OneToMany(() => ModelTest, (modelTest) => modelTest.teacher)
  modelTests: ModelTest[];
}

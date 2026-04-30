import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { QuestionBank } from './question-bank.entity';
import { Teacher } from './teacher.entity';
import { Option } from './option.entity';

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  text: string;

  @ManyToOne(() => QuestionBank, (bank) => bank.questions, { onDelete: 'CASCADE' })
  questionBank: QuestionBank;

  @ManyToOne(() => Teacher, (teacher) => teacher.questions)
  teacher: Teacher;

  @OneToMany(() => Option, (option) => option.question, { cascade: true })
  options: Option[];

  @Column({ type: 'text', nullable: true })
  solutionText: string;

  @Column({ nullable: true })
  solutionImage: string;

  @CreateDateColumn()
  createdAt: Date;
}

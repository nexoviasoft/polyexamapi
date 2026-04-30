import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { StudentExam } from './student-exam.entity.js';
import { Question } from './question.entity.js';
import { Option } from './option.entity.js';

@Entity()
export class StudentAnswer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => StudentExam, (se) => se.answers, { onDelete: 'CASCADE' })
  studentExam: StudentExam;

  @ManyToOne(() => Question)
  question: Question;

  @ManyToOne(() => Option)
  selectedOption: Option;

  @Column({ default: false })
  isCorrect: boolean;
}

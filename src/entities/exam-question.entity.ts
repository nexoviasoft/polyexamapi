import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Exam } from './exam.entity.js';
import { Question } from './question.entity.js';

@Entity()
export class ExamQuestion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Exam, (exam) => exam.examQuestions, { onDelete: 'CASCADE' })
  exam: Exam;

  @ManyToOne(() => Question)
  question: Question;
}

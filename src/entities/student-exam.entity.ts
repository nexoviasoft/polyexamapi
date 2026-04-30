import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Student } from './student.entity.js';
import { Exam } from './exam.entity.js';
import { StudentAnswer } from './student-answer.entity.js';

export enum StudentExamStatus {
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

@Entity()
export class StudentExam {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Student, (student) => student.exams)
  student: Student;

  @ManyToOne(() => Exam)
  exam: Exam;

  @Column({
    type: 'enum',
    enum: StudentExamStatus,
    default: StudentExamStatus.IN_PROGRESS,
  })
  status: StudentExamStatus;

  @Column({ default: 0 })
  score: number;

  @Column({ default: 0 })
  totalQuestions: number;

  @Column({ default: false })
  isPaid: boolean;

  @Column({ nullable: true })
  timeTakenSeconds: number;

  @OneToMany(() => StudentAnswer, (answer) => answer.studentExam, { cascade: true })
  answers: StudentAnswer[];

  @CreateDateColumn()
  startedAt: Date;

  @Column({ nullable: true })
  completedAt: Date;
}

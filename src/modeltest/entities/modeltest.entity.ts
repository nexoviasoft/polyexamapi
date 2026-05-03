import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ExamType } from '../../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../../candidatetype/entities/candidatetype.entity.js';
import { Subject } from '../../subject/entities/subject.entity.js';
import { Teacher } from '../../entities/teacher.entity.js';
import { Exam } from '../../entities/exam.entity.js';

@Entity('model_tests')
export class ModelTest {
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

  @ManyToOne(() => ExamType, (examType) => examType.modelTests)
  examType: ExamType;

  @ManyToOne(() => Candidatetype, (candidateType) => candidateType.modelTests)
  candidateType: Candidatetype;

  @ManyToOne(() => Subject, (subject) => subject.modelTests, { nullable: true })
  subject: Subject | null;

  @ManyToOne(() => Teacher, (teacher) => teacher.modelTests)
  teacher: Teacher;

  @OneToMany(() => Exam, (exam) => exam.modelTest)
  exams: Exam[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

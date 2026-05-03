import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from './student.entity.js';
import { Exam } from './exam.entity.js';
import { Teacher } from './teacher.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

export enum PaymentMethod {
  BKASH = 'bkash',
  NAGAD = 'nagad',
}

export enum PaymentProvider {
  MANUAL = 'manual',
  GATEWAY = 'gateway',
}

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
}

@Entity()
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Student)
  student: Student;

  @ManyToOne(() => Exam, { nullable: true })
  exam: Exam;

  @ManyToOne(() => Subject, { nullable: true })
  subject: Subject;

  @ManyToOne(() => ModelTest, { nullable: true })
  modelTest: ModelTest;

  @ManyToOne(() => Teacher)
  teacher: Teacher;

  @Column({
    type: 'enum',
    enum: PaymentMethod,
  })
  method: PaymentMethod;

  @Column({
    type: 'enum',
    enum: PaymentProvider,
    default: PaymentProvider.MANUAL,
  })
  provider: PaymentProvider;

  @Column({ unique: true })
  transactionId: string;

  @Column()
  senderNumber: string;

  @Column()
  totalAmount: number; // in paisa

  @Column()
  teacherAmount: number; // in paisa

  @Column()
  platformAmount: number; // in paisa

  @Column('simple-array', { nullable: true })
  selectedExamIds: string[];

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  status: PaymentStatus;

  @Column({ nullable: true })
  rejectionReason: string;

  @Column({ nullable: true })
  approvedBy: string;

  @Column({ nullable: true })
  approvedAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}

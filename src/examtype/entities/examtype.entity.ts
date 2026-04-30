import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Subject } from '../../subject/entities/subject.entity.js';
import { ModelTest } from '../../modeltest/entities/modeltest.entity.js';

@Entity('exam_types')
export class ExamType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Subject, (subject) => subject.examType)
  subjects: Subject[];

  @OneToMany(() => ModelTest, (modelTest) => modelTest.examType)
  modelTests: ModelTest[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

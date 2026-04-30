import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentExam } from '../entities/student-exam.entity.js';
import { StudentAnswer } from '../entities/student-answer.entity.js';
import { Payment } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam } from '../entities/exam.entity.js';
import { ExamQuestion } from '../entities/exam-question.entity.js';
import { Question } from '../entities/question.entity.js';
import { Option } from '../entities/option.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExamService } from './student-exam.service.js';
import { StudentExamController } from './student-exam.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StudentExam,
      StudentAnswer,
      Payment,
      Student,
      Exam,
      ExamQuestion,
      Question,
      Option,
      Teacher,
    ]),
  ],
  providers: [StudentExamService],
  controllers: [StudentExamController],
  exports: [StudentExamService],
})
export class StudentExamModule {}

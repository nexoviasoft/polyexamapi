import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentService } from './payment.service.js';
import { PaymentController } from './payment.controller.js';
import { Payment } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam } from '../entities/exam.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam } from '../entities/student-exam.entity.js';
import { User } from '../entities/user.entity.js';
import { ExamQuestion } from '../entities/exam-question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
import { ManualProvider } from './providers/manual.provider.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Payment,
      Student,
      Exam,
      Teacher,
      StudentExam,
      User,
      ExamQuestion,
      Subject,
      ModelTest,
    ]),
  ],
  controllers: [PaymentController],
  providers: [PaymentService, ManualProvider],
  exports: [PaymentService],
})
export class PaymentModule {}

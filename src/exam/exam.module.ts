import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exam } from '../entities/exam.entity.js';
import { ExamQuestion } from '../entities/exam-question.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam } from '../entities/student-exam.entity.js';
import { ExamService } from './exam.service.js';
import { ExamController } from './exam.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Exam, ExamQuestion, Teacher, StudentExam]),
  ],
  providers: [ExamService],
  controllers: [ExamController],
  exports: [ExamService],
})
export class ExamModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exam } from '../entities/exam.entity.js';
import { ExamQuestion } from '../entities/exam-question.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam } from '../entities/student-exam.entity.js';
import { ExamService } from './exam.service.js';
import { ExamController } from './exam.controller.js';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Question } from '../entities/question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Exam, ExamQuestion, Teacher, StudentExam, QuestionBank, Question, Subject, ModelTest]),
  ],
  providers: [ExamService],
  controllers: [ExamController],
  exports: [ExamService],
})
export class ExamModule {}

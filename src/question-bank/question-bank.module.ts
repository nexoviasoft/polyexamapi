import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionBankService } from './question-bank.service.js';
import { QuestionBankController } from './question-bank.controller.js';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Question } from '../entities/question.entity.js';
import { Option } from '../entities/option.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([QuestionBank, Question, Option, Teacher, Subject, ModelTest])],
  controllers: [QuestionBankController],
  providers: [QuestionBankService],
  exports: [QuestionBankService],
})
export class QuestionBankModule {}

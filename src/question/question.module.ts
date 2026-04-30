import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionService } from './question.service.js';
import { QuestionController } from './question.controller.js';
import { Question } from '../entities/question.entity.js';
import { Option } from '../entities/option.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { QuestionBank } from '../entities/question-bank.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Question, Option, Teacher, QuestionBank])],
  controllers: [QuestionController],
  providers: [QuestionService],
  exports: [QuestionService],
})
export class QuestionModule {}

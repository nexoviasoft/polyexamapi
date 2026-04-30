import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExamtypeService } from './examtype.service.js';
import { ExamtypeController } from './examtype.controller.js';
import { ExamType } from './entities/examtype.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ExamType])],
  controllers: [ExamtypeController],
  providers: [ExamtypeService],
  exports: [ExamtypeService],
})
export class ExamtypeModule {}

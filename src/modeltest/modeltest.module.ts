import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModeltestService } from './modeltest.service.js';
import { ModeltestController } from './modeltest.controller.js';
import { ModelTest } from './entities/modeltest.entity.js';
import { ExamType } from '../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Student } from '../entities/student.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ModelTest, ExamType, Candidatetype, Subject, Teacher, Student])],
  controllers: [ModeltestController],
  providers: [ModeltestService],
  exports: [ModeltestService],
})
export class ModeltestModule {}

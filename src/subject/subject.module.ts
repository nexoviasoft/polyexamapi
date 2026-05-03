import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubjectService } from './subject.service.js';
import { SubjectController } from './subject.controller.js';
import { Subject } from './entities/subject.entity.js';
import { ExamType } from '../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Student } from '../entities/student.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Subject, ExamType, Candidatetype, Teacher, Student])],
  controllers: [SubjectController],
  providers: [SubjectService],
  exports: [SubjectService],
})
export class SubjectModule {}

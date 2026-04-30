import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChapterService } from './chapter.service.js';
import { ChapterController } from './chapter.controller.js';
import { Chapter } from './entities/chapter.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../entities/teacher.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Chapter, Subject, Candidatetype, Teacher])],
  controllers: [ChapterController],
  providers: [ChapterService],
  exports: [ChapterService],
})
export class ChapterModule {}

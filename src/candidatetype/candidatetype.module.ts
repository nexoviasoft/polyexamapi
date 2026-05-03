import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CandidatetypeService } from './candidatetype.service.js';
import { CandidatetypeController } from './candidatetype.controller.js';
import { Candidatetype } from './entities/candidatetype.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Candidatetype])],
  controllers: [CandidatetypeController],
  providers: [CandidatetypeService],
})
export class CandidatetypeModule {}

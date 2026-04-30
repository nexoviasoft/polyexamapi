import { Module } from '@nestjs/common';
import { CandidatetypeService } from './candidatetype.service';
import { CandidatetypeController } from './candidatetype.controller';

@Module({
  controllers: [CandidatetypeController],
  providers: [CandidatetypeService],
})
export class CandidatetypeModule {}

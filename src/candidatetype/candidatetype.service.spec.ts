import { Test, TestingModule } from '@nestjs/testing';
import { CandidatetypeService } from './candidatetype.service';

describe('CandidatetypeService', () => {
  let service: CandidatetypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CandidatetypeService],
    }).compile();

    service = module.get<CandidatetypeService>(CandidatetypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

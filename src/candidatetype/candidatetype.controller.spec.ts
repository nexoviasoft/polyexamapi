import { Test, TestingModule } from '@nestjs/testing';
import { CandidatetypeController } from './candidatetype.controller';
import { CandidatetypeService } from './candidatetype.service';

describe('CandidatetypeController', () => {
  let controller: CandidatetypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CandidatetypeController],
      providers: [CandidatetypeService],
    }).compile();

    controller = module.get<CandidatetypeController>(CandidatetypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

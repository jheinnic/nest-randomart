import { Test, TestingModule } from '@nestjs/testing';
import { NgramsService } from './ngrams.service';

describe('NgramsService', () => {
  let service: NgramsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NgramsService],
    }).compile();

    service = module.get<NgramsService>(NgramsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

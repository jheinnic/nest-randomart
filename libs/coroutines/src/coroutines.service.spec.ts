import { Test, TestingModule } from '@nestjs/testing';
import { CoroutinesService } from './coroutines.service';

describe('CoroutinesService', () => {
  let service: CoroutinesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CoroutinesService],
    }).compile();

    service = module.get<CoroutinesService>(CoroutinesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

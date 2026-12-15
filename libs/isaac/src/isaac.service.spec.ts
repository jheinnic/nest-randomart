import { Test, TestingModule } from '@nestjs/testing';
import { IsaacService } from './isaac.service';

describe('IsaacService', () => {
  let service: IsaacService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IsaacService],
    }).compile();

    service = module.get<IsaacService>(IsaacService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

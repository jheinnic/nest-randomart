import { Test, TestingModule } from '@nestjs/testing';
import { RandomartService } from './randomart.service';

describe('RandomartService', () => {
  let service: RandomartService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RandomartService],
    }).compile();

    service = module.get<RandomartService>(RandomartService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

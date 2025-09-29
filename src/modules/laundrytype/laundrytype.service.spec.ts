import { Test, TestingModule } from '@nestjs/testing';
import { LaundrytypeService } from './laundrytype.service';

describe('LaundrytypeService', () => {
  let service: LaundrytypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LaundrytypeService],
    }).compile();

    service = module.get<LaundrytypeService>(LaundrytypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { LaundrytypeController } from './laundrytype.controller';

describe('LaundrytypeController', () => {
  let controller: LaundrytypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LaundrytypeController],
    }).compile();

    controller = module.get<LaundrytypeController>(LaundrytypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

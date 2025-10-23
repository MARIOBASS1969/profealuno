import { Test, TestingModule } from '@nestjs/testing';
import { MarioController } from './mario.controller';
import { MarioService } from './mario.service';

describe('MarioController', () => {
  let controller: MarioController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarioController],
      providers: [MarioService],
    }).compile();

    controller = module.get<MarioController>(MarioController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

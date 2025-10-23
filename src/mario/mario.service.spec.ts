import { Test, TestingModule } from '@nestjs/testing';
import { MarioService } from './mario.service';

describe('MarioService', () => {
  let service: MarioService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MarioService],
    }).compile();

    service = module.get<MarioService>(MarioService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

import { Module } from '@nestjs/common';
import { MarioService } from './mario.service';
import { MarioController } from './mario.controller';

@Module({
  controllers: [MarioController],
  providers: [MarioService],
})
export class MarioModule {}

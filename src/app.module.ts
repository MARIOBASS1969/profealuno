import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MarioModule } from './mario/mario.module';

@Module({
  imports: [MarioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

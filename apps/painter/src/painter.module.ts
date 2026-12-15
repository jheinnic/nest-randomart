import { Module } from '@nestjs/common';
import { PainterController } from './painter.controller';
import { PainterService } from './painter.service';

@Module({
  imports: [],
  controllers: [PainterController],
  providers: [PainterService],
})
export class PainterModule {}

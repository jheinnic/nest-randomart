import { Controller, Get } from '@nestjs/common';
import { PainterService } from './painter.service';

@Controller()
export class PainterController {
  constructor(private readonly painterService: PainterService) {}

  @Get()
  getHello(): string {
    return this.painterService.getHello();
  }
}

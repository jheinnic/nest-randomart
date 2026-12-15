import { Injectable } from '@nestjs/common';

@Injectable()
export class PainterService {
  getHello(): string {
    return 'Hello World!';
  }
}

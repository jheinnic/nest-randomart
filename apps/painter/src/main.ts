import { NestFactory } from '@nestjs/core';
import { PainterModule } from './painter.module';

async function bootstrap() {
  const app = await NestFactory.create(PainterModule);
  await app.listen(3000);
}
bootstrap();

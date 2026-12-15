import { NestFactory } from '@nestjs/core';
import { GalleryModule } from './gallery.module';

async function bootstrap() {
  const app = await NestFactory.create(GalleryModule);
  await app.listen(3000);
}
bootstrap();

import { Module } from '@nestjs/common';
import { CoroutinesService } from './coroutines.service';

@Module({
  providers: [CoroutinesService],
  exports: [CoroutinesService],
})
export class CoroutinesModule {}

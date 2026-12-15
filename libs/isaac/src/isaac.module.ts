import { Module } from '@nestjs/common';
import { IsaacService } from './isaac.service';

@Module({
  providers: [IsaacService],
  exports: [IsaacService],
})
export class IsaacModule {}

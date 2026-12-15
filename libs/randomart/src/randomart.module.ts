import { Module } from '@nestjs/common';
import { RandomartService } from './randomart.service';

@Module({
  providers: [RandomartService],
  exports: [RandomartService],
})
export class RandomartModule {}

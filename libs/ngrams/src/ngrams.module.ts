import { Module } from '@nestjs/common';
import { NgramsService } from './ngrams.service';

@Module({
  providers: [NgramsService],
  exports: [NgramsService],
})
export class NgramsModule {}

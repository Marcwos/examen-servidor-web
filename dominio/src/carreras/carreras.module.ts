import { Module } from '@nestjs/common';
import { CarrerasService } from './carreras.service';

@Module({
  providers: [CarrerasService],
  exports: [CarrerasService],
})
export class CarrerasModule {}

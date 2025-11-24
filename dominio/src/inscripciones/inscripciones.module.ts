import { Module } from '@nestjs/common';
import { InscripcionesService } from './inscripciones.service';

@Module({
  providers: [InscripcionesService],
  exports: [InscripcionesService],
})
export class InscripcionesModule {}

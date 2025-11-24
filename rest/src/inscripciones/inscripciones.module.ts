import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InscripcionesService } from './inscripciones.service';
import { InscripcionesController } from './inscripciones.controller';
import { Inscripcion } from '../../../dominio/src/inscripciones/entities/inscripcione.entity';
import { InscripcionesService as InscripcionesDominioService } from '../../../dominio/src/inscripciones/inscripciones.service';

@Module({
  imports: [TypeOrmModule.forFeature([Inscripcion])],
  controllers: [InscripcionesController],
  providers: [InscripcionesService, InscripcionesDominioService],
  exports: [InscripcionesService],
})
export class InscripcionesModule {}

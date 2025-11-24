import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarrerasService } from './carreras.service';
import { CarrerasController } from './carreras.controller';
import { Carrera } from '../../../dominio/src/carreras/entities/carrera.entity';
import { CarrerasService as CarrerasDominioService } from '../../../dominio/src/carreras/carreras.service';

@Module({
  imports: [TypeOrmModule.forFeature([Carrera])],
  controllers: [CarrerasController],
  providers: [CarrerasService, CarrerasDominioService],
  exports: [CarrerasService],
})
export class CarrerasModule {}

import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Carrera } from '../../../dominio/src/carreras/entities/carrera.entity';

@ObjectType()
export class CarreraType {
  @Field(() => Int)
  id: number;

  @Field()
  tipoCarrera: string;

  @Field()
  fechaInicio: Date;

  @Field()
  fechaFinal: Date;

  static fromDomain(carrera: Carrera): CarreraType {
    const carreraType = new CarreraType();
    carreraType.id = carrera.id;
    carreraType.tipoCarrera = carrera.tipoCarrera;
    carreraType.fechaInicio = carrera.fechaInicio;
    carreraType.fechaFinal = carrera.fechaFinal;
    return carreraType;
  }

  static fromRest(data: {
    id: number;
    tipoCarrera: string;
    fechaInicio: string | Date;
    fechaFinal: string | Date;
  }): CarreraType {
    const carreraType = new CarreraType();
    carreraType.id = data.id;
    carreraType.tipoCarrera = data.tipoCarrera;
    carreraType.fechaInicio = new Date(data.fechaInicio);
    carreraType.fechaFinal = new Date(data.fechaFinal);
    return carreraType;
  }
}


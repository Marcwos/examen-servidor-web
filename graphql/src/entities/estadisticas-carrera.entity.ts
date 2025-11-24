import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CarreraType } from './carrera.entity';

@ObjectType()
export class EstadisticasCarreraType {
  @Field(() => CarreraType)
  carrera: CarreraType;

  @Field(() => Int)
  totalInscripciones: number;

  @Field(() => Int)
  inscripcionesPagadas: number;

  @Field(() => Int)
  inscripcionesPendientes: number;

  @Field(() => Int)
  inscripcionesCanceladas: number;

  @Field()
  porcentajePagadas: number;
}


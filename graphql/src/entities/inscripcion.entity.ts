import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Inscripcion } from '../../../dominio/src/inscripciones/entities/inscripcione.entity';
import { CarreraType } from './carrera.entity';
import { UsuarioType } from './usuario.entity';

@ObjectType()
export class InscripcionType {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  usuarioId: number;

  @Field(() => Int)
  carreraId: number;

  @Field()
  fechaInscripcion: Date;

  @Field()
  numeroDorsal: string;

  @Field({ nullable: true })
  metodoPago?: string;

  @Field()
  estadoPago: string;

  @Field(() => UsuarioType, { nullable: true })
  usuario?: UsuarioType;

  @Field(() => CarreraType, { nullable: true })
  carrera?: CarreraType;

  static fromDomain(inscripcion: Inscripcion): InscripcionType {
    const inscripcionType = new InscripcionType();
    inscripcionType.id = inscripcion.id;
    inscripcionType.usuarioId = inscripcion.usuarioId;
    inscripcionType.carreraId = inscripcion.carreraId;
    inscripcionType.fechaInscripcion = inscripcion.fechaInscripcion;
    inscripcionType.numeroDorsal = inscripcion.numeroDorsal;
    inscripcionType.metodoPago = inscripcion.metodoPago;
    inscripcionType.estadoPago = inscripcion.estadoPago;
    if (inscripcion.usuario) {
      inscripcionType.usuario = UsuarioType.fromDomain(inscripcion.usuario);
    }
    if (inscripcion.carrera) {
      inscripcionType.carrera = CarreraType.fromDomain(inscripcion.carrera);
    }
    return inscripcionType;
  }

  static fromRest(data: {
    id: number;
    usuarioId: number;
    carreraId: number;
    fechaInscripcion: string | Date;
    numeroDorsal: string;
    metodoPago?: string;
    estadoPago: string;
    usuario?: {
      id: number;
      nombre: string;
      apellido: string;
      correo: string;
      telefono: string;
      tipoCamisa: string;
      tallaCamisa: string;
    };
    carrera?: {
      id: number;
      tipoCarrera: string;
      fechaInicio: string | Date;
      fechaFinal: string | Date;
    };
  }): InscripcionType {
    const inscripcionType = new InscripcionType();
    inscripcionType.id = data.id;
    inscripcionType.usuarioId = data.usuarioId;
    inscripcionType.carreraId = data.carreraId;
    inscripcionType.fechaInscripcion = new Date(data.fechaInscripcion);
    inscripcionType.numeroDorsal = data.numeroDorsal;
    inscripcionType.metodoPago = data.metodoPago;
    inscripcionType.estadoPago = data.estadoPago;
    if (data.usuario) {
      inscripcionType.usuario = UsuarioType.fromRest(data.usuario);
    }
    if (data.carrera) {
      inscripcionType.carrera = CarreraType.fromRest(data.carrera);
    }
    return inscripcionType;
  }
}


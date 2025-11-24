import { ObjectType, Field } from '@nestjs/graphql';
import { UsuarioType } from './usuario.entity';
import { InscripcionType } from './inscripcion.entity';

@ObjectType()
export class UsuarioConInscripcionesType extends UsuarioType {
  @Field(() => [InscripcionType], { nullable: true })
  inscripciones?: InscripcionType[];

  static fromRest(data: {
    id: number;
    nombre: string;
    apellido: string;
    correo: string;
    telefono: string;
    tipoCamisa: string;
    tallaCamisa: string;
  }): UsuarioConInscripcionesType {
    const usuarioType = new UsuarioConInscripcionesType();
    usuarioType.id = data.id;
    usuarioType.nombre = data.nombre;
    usuarioType.apellido = data.apellido;
    usuarioType.correo = data.correo;
    usuarioType.telefono = data.telefono;
    usuarioType.tipoCamisa = data.tipoCamisa;
    usuarioType.tallaCamisa = data.tallaCamisa;
    return usuarioType;
  }
}


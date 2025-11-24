import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Usuario } from '../../../dominio/src/usuarios/entities/usuario.entity';

@ObjectType()
export class UsuarioType {
  @Field(() => Int)
  id: number;

  @Field()
  nombre: string;

  @Field()
  apellido: string;

  @Field()
  correo: string;

  @Field()
  telefono: string;

  @Field()
  tipoCamisa: string;

  @Field()
  tallaCamisa: string;

  static fromDomain(usuario: Usuario): UsuarioType {
    const usuarioType = new UsuarioType();
    usuarioType.id = usuario.id;
    usuarioType.nombre = usuario.nombre;
    usuarioType.apellido = usuario.apellido;
    usuarioType.correo = usuario.correo;
    usuarioType.telefono = usuario.telefono;
    usuarioType.tipoCamisa = usuario.tipoCamisa;
    usuarioType.tallaCamisa = usuario.tallaCamisa;
    return usuarioType;
  }

  static fromRest(data: {
    id: number;
    nombre: string;
    apellido: string;
    correo: string;
    telefono: string;
    tipoCamisa: string;
    tallaCamisa: string;
  }): UsuarioType {
    const usuarioType = new UsuarioType();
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


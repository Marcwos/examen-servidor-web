import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { Usuario } from '../../../dominio/src/usuarios/entities/usuario.entity';
import { UsuariosService as UsuariosDominioService } from '../../../dominio/src/usuarios/usuarios.service';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario])],
  controllers: [UsuariosController],
  providers: [UsuariosService, UsuariosDominioService],
  exports: [UsuariosService],
})
export class UsuariosModule {}

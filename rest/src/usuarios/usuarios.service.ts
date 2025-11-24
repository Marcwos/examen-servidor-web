import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from '../../../dominio/src/usuarios/entities/usuario.entity';
import { UsuariosService as UsuariosDominioService } from '../../../dominio/src/usuarios/usuarios.service';
import axios from 'axios';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuariosRepository: Repository<Usuario>,
    private usuariosDominioService: UsuariosDominioService,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    // Validaciones de negocio del dominio
    this.usuariosDominioService.create(createUsuarioDto);

    const usuario = this.usuariosRepository.create(createUsuarioDto);
    const resultado = await this.usuariosRepository.save(usuario);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'usuario',
        operation: 'create',
        data: resultado,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return resultado;
  }

  async findAll() {
    return await this.usuariosRepository.find();
  }

  async findOne(id: number) {
    const usuario = await this.usuariosRepository.findOne({ where: { id } });
    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
    return usuario;
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    // Validaciones de negocio del dominio
    this.usuariosDominioService.update(id, updateUsuarioDto);

    const usuario = await this.findOne(id);
    Object.assign(usuario, updateUsuarioDto);
    const resultado = await this.usuariosRepository.save(usuario);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'usuario',
        operation: 'update',
        data: resultado,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return resultado;
  }

  async remove(id: number) {
    // Validaciones de negocio del dominio
    this.usuariosDominioService.remove(id);

    const usuario = await this.findOne(id);
    const usuarioData = { ...usuario };
    await this.usuariosRepository.remove(usuario);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'usuario',
        operation: 'delete',
        data: usuarioData,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return { message: 'Usuario eliminado exitosamente' };
  }

  async findByCorreo(correo: string) {
    const usuario = await this.usuariosRepository.findOne({ where: { correo } });
    if (!usuario) {
      throw new NotFoundException(`Usuario con correo ${correo} no encontrado`);
    }
    return usuario;
  }
}

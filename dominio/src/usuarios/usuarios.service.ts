import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  create(createUsuarioDto: CreateUsuarioDto) {
    if (!createUsuarioDto.correo) {
      throw new BadRequestException('El correo es requerido');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(createUsuarioDto.correo)) {
      throw new BadRequestException('Formato de correo inválido');
    }

    if (!createUsuarioDto.telefono || createUsuarioDto.telefono.length < 8) {
      throw new BadRequestException('Teléfono debe tener al menos 8 dígitos');
    }

    return { success: true, message: 'Validación exitosa' };
  }

  findAll() {
    return { success: true, message: 'Operación válida' };
  }

  findOne(id: number) {
    if (!id || id <= 0) {
      throw new BadRequestException('ID inválido');
    }
    return { success: true, message: 'Operación válida' };
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    if (!id || id <= 0) {
      throw new BadRequestException('ID inválido');
    }

    if (updateUsuarioDto.correo) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(updateUsuarioDto.correo)) {
        throw new BadRequestException('Formato de correo inválido');
      }
    }

    return { success: true, message: 'Validación exitosa' };
  }

  remove(id: number) {
    if (!id || id <= 0) {
      throw new BadRequestException('ID inválido');
    }
    return { success: true, message: 'Operación válida' };
  }
}

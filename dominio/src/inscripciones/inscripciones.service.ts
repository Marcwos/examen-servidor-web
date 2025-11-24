import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateInscripcionDto } from './dto/create-inscripcione.dto';
import { UpdateInscripcionDto } from './dto/update-inscripcione.dto';

@Injectable()
export class InscripcionesService {
  create(createInscripcionDto: CreateInscripcionDto) {
    if (!createInscripcionDto.usuarioId) {
      throw new BadRequestException('El usuario es requerido');
    }

    if (!createInscripcionDto.carreraId) {
      throw new BadRequestException('La carrera es requerida');
    }

    const estadosValidos = ['pagado', 'pendiente', 'cancelado'];
    if (!estadosValidos.includes(createInscripcionDto.estadoPago)) {
      throw new BadRequestException(`Estado de pago inválido. Use: ${estadosValidos.join(', ')}`);
    }

    if (!createInscripcionDto.numeroDorsal || createInscripcionDto.numeroDorsal.length < 1) {
      throw new BadRequestException('Número de dorsal requerido');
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

  update(id: number, updateInscripcionDto: UpdateInscripcionDto) {
    if (!id || id <= 0) {
      throw new BadRequestException('ID inválido');
    }

    if (updateInscripcionDto.estadoPago) {
      const estadosValidos = ['pagado', 'pendiente', 'cancelado'];
      if (!estadosValidos.includes(updateInscripcionDto.estadoPago)) {
        throw new BadRequestException(`Estado de pago inválido. Use: ${estadosValidos.join(', ')}`);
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

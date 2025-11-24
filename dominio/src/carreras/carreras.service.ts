import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateCarreraDto } from './dto/create-carrera.dto';
import { UpdateCarreraDto } from './dto/update-carrera.dto';

@Injectable()
export class CarrerasService {
  create(createCarreraDto: CreateCarreraDto) {
    if (!createCarreraDto.tipoCarrera) {
      throw new BadRequestException('El tipo de carrera es requerido');
    }

    const inicio = new Date(createCarreraDto.fechaInicio);
    const final = new Date(createCarreraDto.fechaFinal);

    if (inicio >= final) {
      throw new BadRequestException('La fecha de inicio debe ser anterior a la fecha final');
    }

    const ahora = new Date();
    if (inicio < ahora) {
      throw new BadRequestException('La fecha de inicio no puede estar en el pasado');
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

  update(id: number, updateCarreraDto: UpdateCarreraDto) {
    if (!id || id <= 0) {
      throw new BadRequestException('ID inválido');
    }

    if (updateCarreraDto.fechaInicio && updateCarreraDto.fechaFinal) {
      const inicio = new Date(updateCarreraDto.fechaInicio);
      const final = new Date(updateCarreraDto.fechaFinal);

      if (inicio >= final) {
        throw new BadRequestException('La fecha de inicio debe ser anterior a la fecha final');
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

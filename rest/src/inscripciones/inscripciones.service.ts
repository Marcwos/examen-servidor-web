import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInscripcionDto } from './dto/create-inscripcione.dto';
import { UpdateInscripcionDto } from './dto/update-inscripcione.dto';
import { Inscripcion } from '../../../dominio/src/inscripciones/entities/inscripcione.entity';
import { InscripcionesService as InscripcionesDominioService } from '../../../dominio/src/inscripciones/inscripciones.service';
import axios from 'axios';

@Injectable()
export class InscripcionesService {
  constructor(
    @InjectRepository(Inscripcion)
    private inscripcionesRepository: Repository<Inscripcion>,
    private inscripcionesDominioService: InscripcionesDominioService,
  ) {}

  async create(createInscripcionDto: CreateInscripcionDto) {
    // Validaciones de negocio del dominio
    this.inscripcionesDominioService.create(createInscripcionDto);

    // Validar que no exista inscripción duplicada
    const inscripcionExistente = await this.inscripcionesRepository.findOne({
      where: {
        usuarioId: createInscripcionDto.usuarioId,
        carreraId: createInscripcionDto.carreraId,
      },
    });

    if (inscripcionExistente) {
      throw new BadRequestException('El usuario ya está inscrito en esta carrera');
    }

    const inscripcion = this.inscripcionesRepository.create(createInscripcionDto);
    const resultado = await this.inscripcionesRepository.save(inscripcion);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'inscripcion',
        operation: 'create',
        data: resultado,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return resultado;
  }

  async findAll() {
    return await this.inscripcionesRepository.find({
      relations: ['usuario', 'carrera'],
    });
  }

  async findOne(id: number) {
    const inscripcion = await this.inscripcionesRepository.findOne({
      where: { id },
      relations: ['usuario', 'carrera'],
    });
    if (!inscripcion) {
      throw new NotFoundException(`Inscripción con id ${id} no encontrada`);
    }
    return inscripcion;
  }

  async update(id: number, updateInscripcionDto: UpdateInscripcionDto) {
    // Validaciones de negocio del dominio
    this.inscripcionesDominioService.update(id, updateInscripcionDto);

    const inscripcion = await this.findOne(id);
    Object.assign(inscripcion, updateInscripcionDto);
    const resultado = await this.inscripcionesRepository.save(inscripcion);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'inscripcion',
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
    this.inscripcionesDominioService.remove(id);

    const inscripcion = await this.findOne(id);
    const inscripcionData = { ...inscripcion };
    await this.inscripcionesRepository.remove(inscripcion);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'inscripcion',
        operation: 'delete',
        data: inscripcionData,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return { message: 'Inscripción eliminada exitosamente' };
  }

  async findByUsuario(usuarioId: number) {
    return await this.inscripcionesRepository.find({
      where: { usuarioId },
      relations: ['carrera'],
    });
  }

  async findByCarrera(carreraId: number) {
    return await this.inscripcionesRepository.find({
      where: { carreraId },
      relations: ['usuario'],
    });
  }

  async cambiarEstadoPago(id: number, nuevoEstado: string) {
    const estadosValidos = ['pagado', 'pendiente', 'cancelado'];
    if (!estadosValidos.includes(nuevoEstado)) {
      throw new BadRequestException(`Estado de pago inválido. Use: ${estadosValidos.join(', ')}`);
    }

    const inscripcion = await this.findOne(id);
    inscripcion.estadoPago = nuevoEstado;
    return await this.inscripcionesRepository.save(inscripcion);
  }
}

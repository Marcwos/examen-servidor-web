import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCarreraDto } from './dto/create-carrera.dto';
import { UpdateCarreraDto } from './dto/update-carrera.dto';
import { Carrera } from '../../../dominio/src/carreras/entities/carrera.entity';
import { CarrerasService as CarrerasDominioService } from '../../../dominio/src/carreras/carreras.service';
import axios from 'axios';

@Injectable()
export class CarrerasService {
  constructor(
    @InjectRepository(Carrera)
    private carrerasRepository: Repository<Carrera>,
    private carrerasDominioService: CarrerasDominioService,
  ) {}

  async create(createCarreraDto: CreateCarreraDto) {
    // Validaciones de negocio del dominio
    this.carrerasDominioService.create(createCarreraDto);

    const carrera = this.carrerasRepository.create(createCarreraDto);
    const resultado = await this.carrerasRepository.save(carrera);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'carrera',
        operation: 'create',
        data: resultado,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return resultado;
  }

  async findAll() {
    return await this.carrerasRepository.find();
  }

  async findOne(id: number) {
    const carrera = await this.carrerasRepository.findOne({ where: { id } });
    if (!carrera) {
      throw new NotFoundException(`Carrera con id ${id} no encontrada`);
    }
    return carrera;
  }

  async update(id: number, updateCarreraDto: UpdateCarreraDto) {
    // Validaciones de negocio del dominio
    this.carrerasDominioService.update(id, updateCarreraDto);

    const carrera = await this.findOne(id);
    Object.assign(carrera, updateCarreraDto);
    const resultado = await this.carrerasRepository.save(carrera);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'carrera',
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
    this.carrerasDominioService.remove(id);

    const carrera = await this.findOne(id);
    const carreraData = { ...carrera };
    await this.carrerasRepository.remove(carrera);

    // Notificar al webhook
    try {
      await axios.post('http://localhost:3002/webhook/notificaciones', {
        entity: 'carrera',
        operation: 'delete',
        data: carreraData,
      });
    } catch (error) {
      console.error('Error al notificar webhook:', error.message);
    }

    return { message: 'Carrera eliminada exitosamente' };
  }

  async findCarrerasDisponibles() {
    const ahora = new Date();
    const carreras = await this.carrerasRepository
      .createQueryBuilder('carrera')
      .where('carrera.fechaInicio > :ahora', { ahora })
      .orderBy('carrera.fechaInicio', 'ASC')
      .getMany();
    return carreras;
  }

  async findByTipo(tipoCarrera: string) {
    return await this.carrerasRepository.find({ where: { tipoCarrera } });
  }
}

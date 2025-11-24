import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  RestCarrera,
  RestUsuario,
  RestInscripcion,
} from '../interfaces/rest-data.interface';

@Injectable()
export class RestClientService {
  private readonly baseUrl =
    process.env.REST_API_URL || 'http://localhost:3001';

  constructor(private readonly httpService: HttpService) {}

  async getCarreras(): Promise<RestCarrera[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/carreras`),
    );
    return response.data as RestCarrera[];
  }

  async getCarreraById(id: number): Promise<RestCarrera> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/carreras/${id}`),
    );
    return response.data as RestCarrera;
  }

  async getCarrerasDisponibles(): Promise<RestCarrera[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/carreras/disponibles/futuras`),
    );
    return response.data as RestCarrera[];
  }

  async getCarrerasByTipo(tipo: string): Promise<RestCarrera[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/carreras/tipo/${tipo}`),
    );
    return response.data as RestCarrera[];
  }

  async getUsuarios(): Promise<RestUsuario[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/usuarios`),
    );
    return response.data as RestUsuario[];
  }

  async getUsuarioById(id: number): Promise<RestUsuario> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/usuarios/${id}`),
    );
    return response.data as RestUsuario;
  }

  async getUsuarioByCorreo(correo: string): Promise<RestUsuario> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/usuarios/correo/${correo}`),
    );
    return response.data as RestUsuario;
  }

  async getInscripciones(): Promise<RestInscripcion[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/inscripciones`),
    );
    return response.data as RestInscripcion[];
  }

  async getInscripcionById(id: number): Promise<RestInscripcion> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/inscripciones/${id}`),
    );
    return response.data as RestInscripcion;
  }

  async getInscripcionesByUsuario(usuarioId: number): Promise<RestInscripcion[]> {
    const response = await firstValueFrom(
      this.httpService.get(
        `${this.baseUrl}/inscripciones/usuario/${usuarioId}`,
      ),
    );
    return response.data as RestInscripcion[];
  }

  async getInscripcionesByCarrera(carreraId: number): Promise<RestInscripcion[]> {
    const response = await firstValueFrom(
      this.httpService.get(
        `${this.baseUrl}/inscripciones/carrera/${carreraId}`,
      ),
    );
    return response.data as RestInscripcion[];
  }
}


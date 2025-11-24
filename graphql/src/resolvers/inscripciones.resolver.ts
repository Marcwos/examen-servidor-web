import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { InscripcionType } from '../entities/inscripcion.entity';
import { RestClientService } from '../http/rest-client.service';

@Resolver(() => InscripcionType)
export class InscripcionesResolver {
  constructor(private readonly restClientService: RestClientService) {}

  @Query(() => [InscripcionType], { name: 'inscripciones' })
  async getInscripciones(): Promise<InscripcionType[]> {
    const inscripciones = await this.restClientService.getInscripciones();
    return inscripciones.map(inscripcion => InscripcionType.fromRest(inscripcion));
  }

  @Query(() => InscripcionType, { name: 'inscripcion', nullable: true })
  async getInscripcion(@Args('id', { type: () => Int }) id: number): Promise<InscripcionType> {
    const inscripcion = await this.restClientService.getInscripcionById(id);
    return InscripcionType.fromRest(inscripcion);
  }

  @Query(() => [InscripcionType], { name: 'inscripcionesPorUsuario' })
  async getInscripcionesByUsuario(
    @Args('usuarioId', { type: () => Int }) usuarioId: number
  ): Promise<InscripcionType[]> {
    const inscripciones = await this.restClientService.getInscripcionesByUsuario(usuarioId);
    // Transformar datos: ordenar por fecha de inscripción
    return inscripciones
      .map(inscripcion => InscripcionType.fromRest(inscripcion))
      .sort((a, b) => 
        new Date(b.fechaInscripcion).getTime() - new Date(a.fechaInscripcion).getTime()
      );
  }

  @Query(() => [InscripcionType], { name: 'inscripcionesPorCarrera' })
  async getInscripcionesByCarrera(
    @Args('carreraId', { type: () => Int }) carreraId: number
  ): Promise<InscripcionType[]> {
    const inscripciones = await this.restClientService.getInscripcionesByCarrera(carreraId);
    return inscripciones.map(inscripcion => InscripcionType.fromRest(inscripcion));
  }
}


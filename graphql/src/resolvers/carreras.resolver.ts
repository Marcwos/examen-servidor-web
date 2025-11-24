import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { CarreraType } from '../entities/carrera.entity';
import { RestClientService } from '../http/rest-client.service';

@Resolver(() => CarreraType)
export class CarrerasResolver {
  constructor(private readonly restClientService: RestClientService) {}

  @Query(() => [CarreraType], { name: 'carreras' })
  async getCarreras(): Promise<CarreraType[]> {
    const carreras = await this.restClientService.getCarreras();
    return carreras.map(carrera => CarreraType.fromRest(carrera));
  }

  @Query(() => CarreraType, { name: 'carrera', nullable: true })
  async getCarrera(@Args('id', { type: () => Int }) id: number): Promise<CarreraType> {
    const carrera = await this.restClientService.getCarreraById(id);
    return CarreraType.fromRest(carrera);
  }

  @Query(() => [CarreraType], { name: 'carrerasDisponibles' })
  async getCarrerasDisponibles(): Promise<CarreraType[]> {
    const carreras = await this.restClientService.getCarrerasDisponibles();
    // Transformar datos: agregar información adicional si es necesario
    return carreras.map(carrera => {
      const carreraType = CarreraType.fromRest(carrera);
      // Aquí se pueden agregar transformaciones adicionales
      return carreraType;
    });
  }

  @Query(() => [CarreraType], { name: 'carrerasPorTipo' })
  async getCarrerasByTipo(
    @Args('tipo') tipo: string
  ): Promise<CarreraType[]> {
    const carreras = await this.restClientService.getCarrerasByTipo(tipo);
    return carreras.map(carrera => CarreraType.fromRest(carrera));
  }
}


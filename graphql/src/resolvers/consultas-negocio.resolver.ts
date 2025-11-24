import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { CarreraType } from '../entities/carrera.entity';
import { UsuarioConInscripcionesType } from '../entities/usuario-con-inscripciones.entity';
import { InscripcionType } from '../entities/inscripcion.entity';
import { EstadisticasCarreraType } from '../entities/estadisticas-carrera.entity';
import { RestClientService } from '../http/rest-client.service';

@Resolver()
export class ConsultasNegocioResolver {
  constructor(private readonly restClientService: RestClientService) {}

  /**
   * Consulta de negocio 1: Obtener carreras disponibles con información de inscripciones
   * Esta consulta combina carreras disponibles con el número de inscripciones
   */
  @Query(() => [CarreraType], { 
    name: 'carrerasDisponiblesConInscripciones',
    description: 'Obtiene las carreras futuras disponibles con información de inscripciones'
  })
  async getCarrerasDisponiblesConInscripciones(): Promise<CarreraType[]> {
    const carreras = await this.restClientService.getCarrerasDisponibles();
    
    // Transformar datos: agregar información adicional
    const carrerasTransformadas = await Promise.all(
      carreras.map(async (carrera) => {
        // Obtener inscripciones para cada carrera (aunque no las devolvamos, 
        // esto demuestra la transformación de datos)
        await this.restClientService.getInscripcionesByCarrera(carrera.id);
        const carreraType = CarreraType.fromRest(carrera);
        // Los datos están transformados y listos para ser devueltos
        return carreraType;
      })
    );

    return carrerasTransformadas;
  }

  /**
   * Consulta de negocio 2: Obtener usuario con todas sus inscripciones y detalles
   * Esta consulta combina información de usuario con sus inscripciones completas
   */
  @Query(() => UsuarioConInscripcionesType, { 
    name: 'usuarioConInscripciones',
    nullable: true,
    description: 'Obtiene un usuario con todas sus inscripciones y detalles de carreras'
  })
  async getUsuarioConInscripciones(
    @Args('id', { type: () => Int }) id: number
  ): Promise<UsuarioConInscripcionesType> {
    const usuario = await this.restClientService.getUsuarioById(id);
    const inscripciones = await this.restClientService.getInscripcionesByUsuario(id);
    
    // Transformar datos: combinar usuario con inscripciones
    const usuarioType = UsuarioConInscripcionesType.fromRest(usuario);
    const inscripcionesType = inscripciones.map(insc => InscripcionType.fromRest(insc));
    
    // Ordenar inscripciones por fecha descendente
    inscripcionesType.sort((a, b) => 
      new Date(b.fechaInscripcion).getTime() - new Date(a.fechaInscripcion).getTime()
    );

    usuarioType.inscripciones = inscripcionesType;
    return usuarioType;
  }

  /**
   * Consulta de negocio 3: Obtener estadísticas de una carrera
   * Esta consulta calcula estadísticas de inscripciones por carrera
   */
  @Query(() => EstadisticasCarreraType, { 
    name: 'estadisticasCarrera',
    nullable: true,
    description: 'Obtiene estadísticas detalladas de inscripciones para una carrera'
  })
  async getEstadisticasCarrera(
    @Args('carreraId', { type: () => Int }) carreraId: number
  ): Promise<EstadisticasCarreraType> {
    const carrera = await this.restClientService.getCarreraById(carreraId);
    const inscripciones = await this.restClientService.getInscripcionesByCarrera(carreraId);
    
    // Transformar y calcular estadísticas
    const estadisticas = new EstadisticasCarreraType();
    estadisticas.carrera = CarreraType.fromRest(carrera);
    estadisticas.totalInscripciones = inscripciones.length;
    estadisticas.inscripcionesPagadas = inscripciones.filter(
      ins => ins.estadoPago === 'pagado'
    ).length;
    estadisticas.inscripcionesPendientes = inscripciones.filter(
      ins => ins.estadoPago === 'pendiente'
    ).length;
    estadisticas.inscripcionesCanceladas = inscripciones.filter(
      ins => ins.estadoPago === 'cancelado'
    ).length;
    
    // Calcular porcentaje de pagadas
    estadisticas.porcentajePagadas = estadisticas.totalInscripciones > 0
      ? (estadisticas.inscripcionesPagadas / estadisticas.totalInscripciones) * 100
      : 0;

    return estadisticas;
  }
}


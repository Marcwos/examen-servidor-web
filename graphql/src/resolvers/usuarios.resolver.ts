import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { UsuarioType } from '../entities/usuario.entity';
import { RestClientService } from '../http/rest-client.service';

@Resolver(() => UsuarioType)
export class UsuariosResolver {
  constructor(private readonly restClientService: RestClientService) {}

  @Query(() => [UsuarioType], { name: 'usuarios' })
  async getUsuarios(): Promise<UsuarioType[]> {
    const usuarios = await this.restClientService.getUsuarios();
    // Transformar datos: formatear nombres completos
    return usuarios.map(usuario => {
      const usuarioType = UsuarioType.fromRest(usuario);
      return usuarioType;
    });
  }

  @Query(() => UsuarioType, { name: 'usuario', nullable: true })
  async getUsuario(@Args('id', { type: () => Int }) id: number): Promise<UsuarioType> {
    const usuario = await this.restClientService.getUsuarioById(id);
    return UsuarioType.fromRest(usuario);
  }

  @Query(() => UsuarioType, { name: 'usuarioPorCorreo', nullable: true })
  async getUsuarioByCorreo(@Args('correo') correo: string): Promise<UsuarioType> {
    const usuario = await this.restClientService.getUsuarioByCorreo(correo);
    return UsuarioType.fromRest(usuario);
  }
}


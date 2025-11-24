import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { HttpModule } from '@nestjs/axios';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RestClientService } from './http/rest-client.service';
import { CarrerasResolver } from './resolvers/carreras.resolver';
import { UsuariosResolver } from './resolvers/usuarios.resolver';
import { InscripcionesResolver } from './resolvers/inscripciones.resolver';
import { ConsultasNegocioResolver } from './resolvers/consultas-negocio.resolver';

@Module({
  imports: [
    HttpModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: true,
      introspection: true,
      path: '/graphql',
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    RestClientService,
    CarrerasResolver,
    UsuariosResolver,
    InscripcionesResolver,
    ConsultasNegocioResolver,
  ],
})
export class AppModule {}

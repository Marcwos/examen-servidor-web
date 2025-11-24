import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { CarrerasModule } from './carreras/carreras.module';
import { InscripcionesModule } from './inscripciones/inscripciones.module';
import { Usuario } from '../../dominio/src/usuarios/entities/usuario.entity';
import { Carrera } from '../../dominio/src/carreras/entities/carrera.entity';
import { Inscripcion } from '../../dominio/src/inscripciones/entities/inscripcione.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Usuario, Carrera, Inscripcion],
      synchronize: true,
    }),
    UsuariosModule,
    CarrerasModule,
    InscripcionesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InscripcionesModule } from './inscripciones/inscripciones.module';
import { UsuariosService } from './usuarios/usuarios.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { CarrerasService } from './carreras/carreras.service';
import { CarrerasModule } from './carreras/carreras.module';

@Module({
  imports: [InscripcionesModule, UsuariosModule, CarrerasModule],
  controllers: [AppController],
  providers: [AppService, UsuariosService, CarrerasService],
})
export class AppModule {}

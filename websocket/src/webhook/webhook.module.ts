import { Module } from '@nestjs/common';
import { WebhookController } from './webhook.controller';
import { NotificationsModule } from '../notifications/notifications.module';
import { UsuariosModule } from '../../../dominio/src/usuarios/usuarios.module';
import { CarrerasModule } from '../../../dominio/src/carreras/carreras.module';
import { InscripcionesModule } from '../../../dominio/src/inscripciones/inscripciones.module';

@Module({
  imports: [
    NotificationsModule,
    UsuariosModule,
    CarrerasModule,
    InscripcionesModule,
  ],
  controllers: [WebhookController],
})
export class WebhookModule {}

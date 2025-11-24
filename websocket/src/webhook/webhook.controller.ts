import { Controller, Post, Body, HttpCode, BadRequestException } from '@nestjs/common';
import { NotificationsGateway } from '../notifications/notifications.gateway';
import { UsuariosService } from '../../../dominio/src/usuarios/usuarios.service';
import { CarrerasService } from '../../../dominio/src/carreras/carreras.service';
import { InscripcionesService } from '../../../dominio/src/inscripciones/inscripciones.service';

export interface WebhookPayload {
  entity: 'usuario' | 'carrera' | 'inscripcion';
  operation: 'create' | 'update' | 'delete';
  data: any;
}

@Controller('webhook')
export class WebhookController {
  constructor(
    private readonly notificationsGateway: NotificationsGateway,
    private readonly usuariosService: UsuariosService,
    private readonly carrerasService: CarrerasService,
    private readonly inscripcionesService: InscripcionesService,
  ) {}

  @Post('notificaciones')
  @HttpCode(200)
  async handleNotification(@Body() payload: WebhookPayload) {
    console.log('Webhook recibido:', payload);

    // Validaciones de dominio antes de emitir
    try {
      if (payload.operation === 'create') {
        if (payload.entity === 'usuario') {
          this.usuariosService.create(payload.data);
        } else if (payload.entity === 'carrera') {
          this.carrerasService.create(payload.data);
        } else if (payload.entity === 'inscripcion') {
          this.inscripcionesService.create(payload.data);
        }
      } else if (payload.operation === 'update') {
        if (payload.entity === 'usuario') {
          this.usuariosService.update(payload.data.id, payload.data);
        } else if (payload.entity === 'carrera') {
          this.carrerasService.update(payload.data.id, payload.data);
        } else if (payload.entity === 'inscripcion') {
          this.inscripcionesService.update(payload.data.id, payload.data);
        }
      }
    } catch (error) {
      console.error('Error en validación de dominio:', error.message);
      throw new BadRequestException(error.message);
    }

    // Construir el mensaje de notificación
    const notification = {
      id: payload.data.id || null,
      entity: payload.entity,
      operation: payload.operation,
      timestamp: new Date().toISOString(),
      data: payload.data,
    };

    // Emitir al WebSocketGateway
    this.notificationsGateway.sendNotification(notification);

    return { success: true, message: 'Notificación procesada y validada' };
  }
}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebhookModule } from './webhook/webhook.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [WebhookModule, NotificationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

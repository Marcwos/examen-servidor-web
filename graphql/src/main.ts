import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar CORS para Apollo Studio
  app.enableCors({
    origin: true,
    credentials: true,
  });
  
  const port = process.env.PORT ?? 3003;
  await app.listen(port);
  console.log(`GraphQL API running on: http://localhost:${port}/graphql`);
  console.log(`Apollo Studio available at: http://localhost:${port}/graphql`);
}
bootstrap();

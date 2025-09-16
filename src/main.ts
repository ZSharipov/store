import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as expressBasicAuth from 'express-basic-auth';
import { BASIC_AUTH_PASSWORD, BASIC_AUTH_USER } from './config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(
    expressBasicAuth({
      challenge: true,
      users: {
        [BASIC_AUTH_USER]: BASIC_AUTH_PASSWORD,
        // [process.env.BASIC_AUTH_USER]: process.env.BASIC_AUTH_PASSWORD,
      },
    }),
  );
  app.useGlobalPipes(
    new ValidationPipe({
      transformOptions: { enableImplicitConversion: true },
      whitelist: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

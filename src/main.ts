import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { Request, Response } from 'express';
import { existsSync } from 'fs';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const clientDistDir = join(process.cwd(), 'client', 'dist');
  const clientIndexPath = join(clientDistDir, 'index.html');
  const legacyIndexPath = join(process.cwd(), 'index.html');

  if (existsSync(clientIndexPath)) {
    app.useStaticAssets(clientDistDir);
  }

  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.get('/', (_req: Request, res: Response) => {
    res.sendFile(existsSync(clientIndexPath) ? clientIndexPath : legacyIndexPath);
  });

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();

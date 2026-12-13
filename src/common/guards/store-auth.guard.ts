import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

export const STORE_API_KEY = 'novastore-client';

@Injectable()
export class StoreAuthGuard implements CanActivate {
  private readonly logger = new Logger('RequestFlow');

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest<Request>();

    if (isPublic) {
      this.logger.log(`[2. Guard] Public route allowed: ${request.method} ${request.originalUrl}`);
      return true;
    }

    const apiKey = request.header('x-api-key');
    if (apiKey !== STORE_API_KEY) {
      this.logger.warn(`[2. Guard] Blocked ${request.method} ${request.originalUrl} (missing/invalid x-api-key)`);
      throw new UnauthorizedException(
        `Missing or invalid x-api-key header (expected: ${STORE_API_KEY})`,
      );
    }

    this.logger.log(`[2. Guard] Authorized ${request.method} ${request.originalUrl}`);
    return true;
  }
}

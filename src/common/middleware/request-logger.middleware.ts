import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('RequestFlow');

  use(req: Request, res: Response, next: NextFunction): void {
    const startedAt = Date.now();
    (req as Request & { startedAt?: number }).startedAt = startedAt;

    this.logger.log(`[1. Middleware] Incoming ${req.method} ${req.originalUrl}`);

    res.on('finish', () => {
      const durationMs = Date.now() - startedAt;
      this.logger.log(
        `[7. Response] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`,
      );
    });

    next();
  }
}

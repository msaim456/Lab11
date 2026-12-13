import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: {
    path: string;
    method: string;
    durationMs: number;
    timestamp: string;
  };
}

@Injectable()
export class ResponseTransformInterceptor<T>
  implements NestInterceptor<T, ApiSuccessResponse<T>>
{
  private readonly logger = new Logger('RequestFlow');

  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiSuccessResponse<T>> {
    const request = context.switchToHttp().getRequest<Request & { startedAt?: number }>();
    const startTime = request.startedAt ?? Date.now();

    this.logger.log(`[3. Interceptor:Pre] ${request.method} ${request.originalUrl}`);

    return next.handle().pipe(
      map((data) => {
        const durationMs = Date.now() - startTime;
        this.logger.log(
          `[6. Interceptor:Post] Wrapped response for ${request.method} ${request.originalUrl} (${durationMs}ms)`,
        );

        return {
          success: true,
          data,
          meta: {
            path: request.originalUrl,
            method: request.method,
            durationMs,
            timestamp: new Date().toISOString(),
          },
        };
      }),
    );
  }
}

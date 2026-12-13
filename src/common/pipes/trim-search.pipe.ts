import { ArgumentMetadata, Injectable, Logger, PipeTransform } from '@nestjs/common';

@Injectable()
export class TrimSearchPipe implements PipeTransform<string | undefined, string | undefined> {
  private readonly logger = new Logger('RequestFlow');

  transform(value: string | undefined, metadata: ArgumentMetadata): string | undefined {
    if (typeof value !== 'string') {
      return value;
    }

    const trimmed = value.trim();
    this.logger.log(`[4. Pipe] TrimSearchPipe (${metadata.data ?? 'query'}): "${trimmed}"`);
    return trimmed || undefined;
  }
}

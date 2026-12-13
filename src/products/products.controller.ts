import { Controller, Get, Logger, Param, ParseIntPipe, Query } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';
import { TrimSearchPipe } from '../common/pipes/trim-search.pipe';
import { Product } from './product';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  private readonly logger = new Logger('RequestFlow');

  constructor(private readonly productsService: ProductsService) {}

  @Public()
  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('search', TrimSearchPipe) search?: string,
  ): Product[] {
    this.logger.log('[5. Controller] ProductsController.findAll()');
    return this.productsService.findAll(category, search);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Product {
    this.logger.log(`[5. Controller] ProductsController.findOne(${id})`);
    return this.productsService.findOne(id);
  }
}

import { Body, Controller, Get, Logger, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './order';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  private readonly logger = new Logger('RequestFlow');

  constructor(private readonly ordersService: OrdersService) {}

  @Public()
  @Get()
  findAll(): Order[] {
    this.logger.log('[5. Controller] OrdersController.findAll()');
    return this.ordersService.findAll();
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Order {
    this.logger.log(`[5. Controller] OrdersController.findOne(${id})`);
    return this.ordersService.findOne(id);
  }

  @Post()
  create(@Body() createOrderDto: CreateOrderDto): Order {
    this.logger.log('[5. Controller] OrdersController.create()');
    return this.ordersService.create(createOrderDto);
  }
}

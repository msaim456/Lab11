import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderItem } from './order';

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  constructor(private readonly productsService: ProductsService) {}

  findAll(): Order[] {
    return [...this.orders];
  }

  findOne(id: number): Order {
    const order = this.orders.find((item) => item.id === id);
    if (!order) {
      throw new NotFoundException(`Order ${id} was not found`);
    }
    return order;
  }

  create(createOrderDto: CreateOrderDto): Order {
    const resolvedItems: OrderItem[] = createOrderDto.items.map((item) => {
      const product = this.productsService.findOne(item.productId);
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      };
    });

    const subtotal = Number(
      resolvedItems
        .reduce((sum, item) => sum + item.price * item.quantity, 0)
        .toFixed(2),
    );
    const tax = Number((subtotal * 0.08).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));

    const order: Order = {
      id: Date.now(),
      customerName: createOrderDto.customerName,
      customerEmail: createOrderDto.customerEmail,
      address: createOrderDto.address,
      city: createOrderDto.city,
      zipCode: createOrderDto.zipCode,
      items: resolvedItems,
      subtotal,
      tax,
      total,
      createdAt: new Date().toISOString(),
    };

    this.orders.unshift(order);
    return order;
  }
}

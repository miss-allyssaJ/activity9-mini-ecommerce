import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CartService } from '../cart/cart.service';
import { ProductsService } from '../products/products.service';
import { Order } from './orders.interface';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private nextId = 1;

  constructor(
    private cartService: CartService,
    private productsService: ProductsService,
  ) {}

  checkout(): Order {
    const items = this.cartService.findAll();

    if (items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }


    for (const item of items) {
      const product = this.productsService.findOne(item.productId);

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Not enough stock for ${product.name}`,
        );
      }
    }
    for (const item of items) {
      const product = this.productsService.findOne(item.productId);

      this.productsService.update(product.id, {
        stock: product.stock - item.quantity,
      });
    }

    const total = items.reduce((sum, i) => sum + i.total, 0);

    const order: Order = {
      id: this.nextId++,
      items,
      total,
      status: 'PLACED',
    };

    this.orders.push(order);
    this.cartService.clear();

    return order;
  }

  findAll(): Order[] {
    return this.orders;
  }

  findOne(id: number): Order {
    const order = this.orders.find(o => o.id === id);
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  update(id: number, status: string): Order {
    const order = this.findOne(id);
    order.status = status;
    return order;
  }

  remove(id: number) {
    const index = this.orders.findIndex(o => o.id === id);
    if (index === -1) throw new NotFoundException('Order not found');
    this.orders.splice(index, 1);
    return { message: 'Order deleted successfully' };
  }
}

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { CartItem } from './cart.interface';

@Injectable()
export class CartService {
  private cart: CartItem[] = [];

  constructor(private productsService: ProductsService) {}

  add(productId: number, quantity: number): CartItem {
    const product = this.productsService.findOne(productId);

    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    if (quantity > product.stock) {
      throw new BadRequestException('Not enough stock');
    }

    const existing = this.cart.find(i => i.productId === productId);

    if (existing) {
      if (existing.quantity + quantity > product.stock) {
        throw new BadRequestException('Not enough stock');
      }
      existing.quantity += quantity;
      existing.total = existing.quantity * existing.price;
      return existing;
    }

    const item: CartItem = {
      productId,
      name: product.name,
      price: product.price,
      quantity,
      total: product.price * quantity,
    };

    this.cart.push(item);
    return item;
  }

  findAll(): CartItem[] {
    return this.cart;
  }

  update(productId: number, quantity: number): CartItem {
    const item = this.cart.find(i => i.productId === productId);
    if (!item) throw new NotFoundException('Item not found');

    item.quantity = quantity;
    item.total = item.price * quantity;
    return item;
  }

  remove(productId: number) {
    const index = this.cart.findIndex(i => i.productId === productId);
    if (index === -1) throw new NotFoundException('Item not found');

    this.cart.splice(index, 1);
    return { message: 'Item removed from cart' };
  }

  clear() {
    this.cart = [];
    return { message: 'Cart cleared' };
  }
}

// src/products/products.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'Pikbuy T-Shirt', price: 499, stock: 20 },
    { id: 2, name: 'Pikbuy Cap', price: 299, stock: 15 },
  ];

  findAll() {
    return this.products;
  }

  create(dto) {
    const newProduct = {
      id: this.products.length + 1,
      ...dto,
    };
    this.products.push(newProduct);
    return newProduct;
  }
}

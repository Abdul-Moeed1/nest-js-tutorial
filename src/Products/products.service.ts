import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Keyboard', price: 79 },
    { id: 3, name: 'Monitor', price: 299 },
    { id: 4, name: 'Mouse', price: 39 },
    { id: 5, name: 'Headset', price: 129 },
  ];

  findAll() {
    const limit = Number(process.env.PRODUCT_LIMIT) || this.products.length;
    const currency = process.env.DEFAULT_CURRENCY || 'USD';

    return {
      currency,
      limit,
      data: this.products.slice(0, limit),
    };
  }

  findOne(id: number) {
    const product = this.products.find((item) => item.id === id);
    const currency = process.env.DEFAULT_CURRENCY || 'USD';

    return {
      currency,
      data: product ?? null,
    };
  }

  create(body: { name: string; price: number }) {
    const product = {
      id: this.products.length + 1,
      name: body.name,
      price: body.price,
    };
    this.products.push(product);

    return {
      currency: process.env.DEFAULT_CURRENCY || 'USD',
      data: product,
    };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async findAll() {
    const currency = process.env.DEFAULT_CURRENCY || 'USD';
    const data = await this.productModel.find().exec();

    return { currency, data };
  }

  async findOne(id: string) {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product ${id} not found`);
    }

    return {
      currency: process.env.DEFAULT_CURRENCY || 'USD',
      data: product,
    };
  }

  async create(body: { name: string; price: number }) {
    const product = await this.productModel.create(body);

    return {
      currency: process.env.DEFAULT_CURRENCY || 'USD',
      data: product,
    };
  }

  async remove(id: string) {
    const product = await this.productModel.findByIdAndDelete(id).exec();
    if (!product) {
      throw new NotFoundException(`Product ${id} not found`);
    }

    return { message: 'Product deleted', data: product };
  }
}

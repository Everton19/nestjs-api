import { Module, OnModuleInit } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule implements OnModuleInit {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly productsService: ProductsService,
  ) {}

  async onModuleInit() {
    const products = [
      {
        name: 'Product 1',
        slug: 'product-1',
        description: 'Description 1',
        price: 10.0,
      },
      {
        name: 'Product 2',
        slug: 'product-2',
        description: 'Description 2',
        price: 20.0,
      },
      {
        name: 'Product 3',
        slug: 'product-3',
        description: 'Description 3',
        price: 30.0,
      },
    ];

    await this.prismaService.product.deleteMany({});

    for (const product of products) {
      await this.productsService.create(product);
    }
  }
}

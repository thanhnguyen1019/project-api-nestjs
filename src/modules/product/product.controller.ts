import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private service: ProductService) {}

  @Post()
  create(@Body() body: Record<string, any>) {
    return this.service.create(body);
  }

  @Get()
  findAll(
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('typeId') typeId?: string, // lọc theo 1 LaundryType cụ thể
  ) {
    return this.service.findAll({ q, status, typeId });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Record<string, any>) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}

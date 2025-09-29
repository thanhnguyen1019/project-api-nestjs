import { Controller, Post, Get, Body, Param, Put, Delete } from '@nestjs/common';
import { LaundryTypeService } from './laundrytype.service';

@Controller('laundry-types')
export class LaundryTypeController {
  constructor(private readonly laundryTypeService: LaundryTypeService) {}

  @Post()
  async create(@Body() body: { name: string; code: string; status: number }) {
    return this.laundryTypeService.create(body.name, body.code, body.status);
  }

  @Get()
  async getAll() {
    return this.laundryTypeService.findAll();
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.laundryTypeService.findById(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: Partial<{ name: string; code: string; status: number }>) {
    return this.laundryTypeService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.laundryTypeService.delete(id);
  }
}

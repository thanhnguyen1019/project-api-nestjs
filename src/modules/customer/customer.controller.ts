import { BadRequestException, Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { UserService } from '../user/user.service';
import { isValidObjectId } from 'mongoose';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerService:CustomerService, private readonly userService:UserService){
        
        
    }

  @Get()
  async index(@Query() query:any) {
    return query;
  }

  @Get('/:id')
  async getCustomerById(@Param('id') id:string) 
  {
     if (!isValidObjectId(id)) {
        throw new BadRequestException('Không tồn tại khách hàng');
      }

      return this.customerService.findOne(id);
  }
  @Post()
  async create(@Body() body: { name: string;code:string; email: string;phone:string;address:string })
  {
    return this.customerService.create(body.name ,body.code,body.email,body.phone,body.address);
  }
  @Patch(':id')
  async update(@Param('id') id: string,@Body() body: { name: string;code:string; email: string;phone:string;address:string })
  {
    return this.customerService.update(id,body.name ,body.code,body.email,body.phone,body.address);
  }
  @Delete(':id')
  async delete(@Param('id') id:string)
  {
    return this.customerService.delete(id);
  }

}

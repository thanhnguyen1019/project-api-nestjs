import {  Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Customer, CustomerDocument } from './customer.schema';
import {  Model } from 'mongoose';

@Injectable()
export class CustomerService {
    constructor(
        @InjectModel(Customer.name) private customerModel:Model<CustomerDocument>
    ) {}
    async create(name :string,code:string,email:string,phone:string,address:string)
    {
        const dataCustomer=new this.customerModel({name,code,email,phone,address});
        return dataCustomer.save();
    }
    async findOne(id: string)
    {
      
       const customer=await this.customerModel.findById(id);
       
       if(!customer) throw new NotFoundException('Không tìm thấy khách hàng');
       return customer;
    }
    async update(id: string,name :string,code:string,email:string,phone:string,address:string)
    {
         const updated = await this.customerModel.findByIdAndUpdate(id, {name ,code,email,phone,address}, { new: true });
         if (!updated) throw new NotFoundException('Không tồn khai khách hàng');
        return updated;
    }
    async delete(id: string) {
    const res = await this.customerModel.findByIdAndDelete(id);
    if (!res) throw new NotFoundException('Không tìm thấy khách hàng');
    return { deleted: true };
  }
}

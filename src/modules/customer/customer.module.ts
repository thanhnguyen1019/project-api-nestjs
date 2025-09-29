import { Module } from '@nestjs/common';
import { CustomerController } from './customer.controller';
import { CustomerService } from './customer.service';
import { UserService } from '../user/user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Customer, CustomerSchema } from './customer.schema';
import { UserModule } from '../user/user.module';

@Module({
    imports: [
    MongooseModule.forFeature([
      { name: Customer.name, schema: CustomerSchema }
    ]),
    UserModule
  ],
  controllers: [CustomerController],
  providers: [CustomerService]
})
export class CustomerModule {}

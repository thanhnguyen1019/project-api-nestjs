import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomerModule } from './modules/customer/customer.module';
import { UserModule } from './modules/user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { LaundryTypeModel } from './modules/laundrytype/laundrytype.module';
import { ProductModule } from './modules/product/product.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nestjs-project', {
    }),
     ConfigModule.forRoot({
      isGlobal: true, //  để dùng ở bất kỳ đâu không cần import lại
    }),
    CustomerModule,
    UserModule,
    AuthModule,
    LaundryTypeModel,
    ProductModule
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

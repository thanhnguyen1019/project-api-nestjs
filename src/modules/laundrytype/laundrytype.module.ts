import { Module } from '@nestjs/common';
import { LaundryTypeService } from './laundrytype.service';
import { LaundryTypeController } from './laundrytype.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { LaundryType, LaundryTypeSchema } from './laundrytype.schema';

@Module({
   imports: [
          MongooseModule.forFeature([
            { name: LaundryType.name, schema: LaundryTypeSchema }
          ]),
        ],
  controllers: [LaundryTypeController],
  providers: [LaundryTypeService]
})
export class LaundryTypeModel {}

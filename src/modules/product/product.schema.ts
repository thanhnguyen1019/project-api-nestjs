import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: [true, 'name is required'], trim: true })
  name: string;

  @Prop({
    required: [true, 'code is required'],
    unique: true,
    uppercase: true,
    trim: true,
  })
  code: string;

  @Prop({
    type: Number,
    enum: [0, 1],     
    default: 1,
  })
  status: number;

  @Prop({
    type: String,
    trim: true,
    default: '',
  })
  image: string;

  @Prop({
    type: [{ type: Types.ObjectId, ref: 'LaundryType' }], 
    validate: [(arr: Types.ObjectId[]) => Array.isArray(arr) && arr.length > 0, 'laundryTypes required'],
  })
  laundryTypes: Types.ObjectId[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);

// Index hữu ích cho search
ProductSchema.index({ name: 'text', code: 'text' });

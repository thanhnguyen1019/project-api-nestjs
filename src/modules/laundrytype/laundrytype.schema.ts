import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type LaundryTypeDocument =  LaundryType & Document;
@Schema({ timestamps: true })
export class  LaundryType {
  @Prop({ required: true })
  name: string;

 @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true, enum: [0, 1], default: 1 })
  status: number;
}
export const  LaundryTypeSchema = SchemaFactory.createForClass( LaundryType);
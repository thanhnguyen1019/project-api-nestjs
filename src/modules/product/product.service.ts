import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, Types } from 'mongoose';
import { Product, ProductDocument } from './product.schema';

@Injectable()
export class ProductService {
  constructor(@InjectModel(Product.name) private model: Model<ProductDocument>) {}

  async create(body: Record<string, any>) {
    try {
      // Chuẩn hoá laundryTypes về ObjectId[]
      if (Array.isArray(body.laundryTypes)) {
        body.laundryTypes = body.laundryTypes.map((id) => new Types.ObjectId(id));
      }
      return await new this.model(body).save();
    } catch (e: any) {
      throw new BadRequestException(e?.message);
    }
  }

  async findAll(params: { q?: string; status?: string | number; typeId?: string }) {
    const filter: FilterQuery<ProductDocument> = {};

    if (params?.q) {
      filter.$text = { $search: params.q };
    }
    if (params?.status !== undefined) {
      const s = typeof params.status === 'string' ? parseInt(params.status, 10) : params.status;
      if ([0, 1].includes(s as number)) filter.status = s;
    }
    if (params?.typeId) {
      filter.laundryTypes = new Types.ObjectId(params.typeId);
    }

    return this.model
      .find(filter)
      .populate('laundryTypes', 'name code status')
      .sort({ createdAt: -1 })
      .lean();
  }

  async findOne(id: string) {
    const found = await this.model.findById(id).populate('laundryTypes', 'name code status');
    if (!found) throw new NotFoundException('Product not found');
    return found;
  }

  async update(id: string, body: Partial<Product>) {
    try {
      if (Array.isArray((body as any).laundryTypes)) {
        (body as any).laundryTypes = (body as any).laundryTypes.map((x: any) => new Types.ObjectId(x));
      }
      const updated = await this.model.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true,
      });
      if (!updated) throw new NotFoundException('Product not found');
      return updated;
    } catch (e: any) {
      throw new BadRequestException(e?.message);
    }
  }

  async remove(id: string) {
    const res = await this.model.findByIdAndDelete(id);
    if (!res) throw new NotFoundException('Product not found');
  }
}

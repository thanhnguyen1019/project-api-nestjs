import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { LaundryType, LaundryTypeDocument } from './laundrytype.schema';
import { LaundryTypeModel } from './laundrytype.module';
import { Model } from 'mongoose';

@Injectable()
export class LaundryTypeService {
    constructor(
       @InjectModel(LaundryType.name)
    private readonly laundryTypeModel: Model<LaundryTypeDocument>,
)
{

}

 async create(name: string, code: string, status: number) {
    const existing = await this.laundryTypeModel.findOne({ code });
    if (existing) {
      throw new BadRequestException('Mã loại giặt đã tồn tại');
    }

    const laundryType = new this.laundryTypeModel({ name, code, status });
    return laundryType.save();
  }

  async findAll() {
    return this.laundryTypeModel.find();
  }

  async findById(id: string) {
    const type = await this.laundryTypeModel.findById(id);
    if (!type) {
      throw new NotFoundException('Không tìm thấy loại giặt');
    }
    return type;
  }

  async update(id: string, data: Partial<LaundryType>) {
    const updated = await this.laundryTypeModel.findByIdAndUpdate(id, data, { new: true });
    if (!updated) {
      throw new NotFoundException('Không tìm thấy loại giặt để cập nhật');
    }
    return updated;
  }

  async delete(id: string) {
    const deleted = await this.laundryTypeModel.findByIdAndDelete(id);
    if (!deleted) {
      throw new NotFoundException('Không tìm thấy loại giặt để xóa');
    }
    return deleted;
  }
}

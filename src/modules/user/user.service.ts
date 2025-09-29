import { ConflictException, Injectable } from '@nestjs/common';
import { User, UserDocument } from './user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {

    }
    async list() {
        return this.userModel.find();
    }
    async create(name: string, email: string, password: string) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        try {
            const user = new this.userModel({ name, email, password: hashedPassword });
            return await user.save();
        } catch (error) {
            if (error.code === 11000 && error.keyPattern?.email) {
                throw new ConflictException('Email đã tồn tại');
            }
            throw error;
        }
    }

    async findByEmail(email: string) {
        return this.userModel.findOne({ email });
    }
}

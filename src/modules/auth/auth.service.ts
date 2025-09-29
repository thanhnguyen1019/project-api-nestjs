import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    constructor(private readonly userService:UserService, private readonly configService: ConfigService)
    {

    }
    async login(email:string,password:string)
    {
        const user = await this.userService.findByEmail(email);
        if (!user) {
        throw new UnauthorizedException('Không tồn tại tài khoản');
        }

        const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
            throw new UnauthorizedException('Sai email hoặc mật khẩu');
            }
           const secret = this.configService.get<string>('JWT_SECRET')!;
            /**
             * Lưu ý dùng ! để ép kiểu 
             */
            
        const payload = { userId: user._id, email: user.email };
        const token = jwt.sign(payload, secret, { expiresIn: '1h' });
        return {
            access_token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
            };
    }
}

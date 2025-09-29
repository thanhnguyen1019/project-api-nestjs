import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService)
    {

    }
    @Get()
    async list()
    {
        return this.userService.list();
    }
    @Post()
    async create(@Body() body:{name:string,email:string,password:string})
    {
        return this.userService.create(body.name ,body.email,body.password);
        
    }
}

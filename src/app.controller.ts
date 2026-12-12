import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { type User } from './user.interface.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('users')
  getusers() {
    return this.appService.getUsers;
  }
  @Get('/users/:id')
  getUserById(@Param('id') id: string) {
    return this.appService.getUserById(Number(id));
  }
  @Post('users')
  AddUser(@Body() data: User = {} as User) {
    return this.appService.addUser(data);
  }
  @Put('/:id')
  updateUser(@Param('id') id: string, @Body() data: User = {} as User) {
    return this.appService.updateUser(Number(id), data);
  }

  @Delete('/:id')
  deleteUsr(@Param('id') id: string) {
    return this.appService.DeleteUser(Number(id));
  }
}
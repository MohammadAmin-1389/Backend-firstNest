import { Injectable } from '@nestjs/common';
import { type User } from './user.interface.js';
import { CreateUserDto } from './create-user.dto.js';

@Injectable()
export class AppService {
  getUsers: {
    id: number;
    name: string;
    age: number;
    phone: number;
    addres: string;
  }[] = [
    {
      id: 1,
      name: 'ali',
      age: 13,
      phone: 9124569883,
      addres: 'lflom,pgfkdojjihdogd',
    },
    {
      id: 2,
      name: 'mahdi',
      age: 42,
      phone: 9854895684,
      addres: 'lkglsktpsktrmosktretgik',
    },
  ];
  getHello(): string {
    return 'Hello World!';
  }
  // getAllUsers() {
  //   return this.getUsers;
  // }
  getUserById(id: number) {
    return this.getUsers.find((user) => user.id === id);
  }
  addUser(data: CreateUserDto) {
    this.getUsers.push(data);
    return data;
  }
  updateUser(id: number, data: User) {
    const filteredList = this.getUsers.find((item) => item.id === id);
    if (!filteredList) return 'Error';
    if (data.name) filteredList.name = data.name;

    this.getUsers = this.getUsers.filter((item) => item.id != id);

    this.getUsers.push(filteredList);
    return this.getUsers;
  }
  DeleteUser(id: number) {
    const target = this.getUsers.find((item) => item.id === id);

    if (!target) return 'not found';
    this.getUsers = this.getUsers.filter((item) => item.id != id);
    return this.getUsers;
  }
}

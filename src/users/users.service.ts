import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { randomUUID, UUID } from 'crypto';

@Injectable()
export class UsersService {
  private users: CreateUserDto[] = [];
  create(createUserDto: CreateUserDto) {
    createUserDto.id = randomUUID();
    this.users.push(createUserDto);
    return createUserDto;
  }

  findAll() {
    return this.users;
  }

  findOne(id: UUID) {
    const user: CreateUserDto | undefined = this.users.find((user) => user.id == id)
    if (user == undefined)
      throw new NotFoundException('User not found');
    return user;
  }

  update(id: UUID, updateUserDto: UpdateUserDto) {
    const idUser = this.users.findIndex((user) => user.id == id);
    if (idUser == -1)
      throw new NotFoundException('User not found');
    this.users[idUser] = { ...this.users[idUser], ...updateUserDto };
    return updateUserDto;
  }

  remove(id: UUID) {
    const users: CreateUserDto[] = this.users.filter((user) => user.id !== id);
    return users;
  }
}

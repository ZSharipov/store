import { ConflictException, Injectable } from '@nestjs/common';
import {
  CreateUserDTO,
  GetUserDTO,
  GetUsersDTO,
  getUsersQueryDTO,
  UpdateUserDTO,
} from './dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from 'generated/prisma';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getUsers(query: getUsersQueryDTO): Promise<GetUsersDTO> {
    const count = await this.prisma.users.count();
    const users = await this.prisma.users.findMany({
      omit: { password: true },
      take: query.take,
      skip: query.skip,
    });
    return { count: count, data: users };
  }

  async getUserById(userId: number): Promise<GetUserDTO> {
    const user = await this.prisma.users.findUnique({
      omit: { password: true },
      where: { id: userId },
    });
    return user;
  }

  async createUser(data: CreateUserDTO): Promise<number> {
    await this.checkEmail(data.email);
    const { id } = await this.prisma.users.create({
      data,
    });
    return id;
  }

  async updateUser(userId: number, data: UpdateUserDTO): Promise<GetUserDTO> {
    await this.checkEmail(data.email, userId);
    const result = await this.prisma.users.update({
      data,
      where: { id: userId },
    });
    delete result.password;
    return result;
  }

  async deleteUser(userId: number): Promise<Prisma.BatchPayload> {
    return await this.prisma.users.deleteMany({
      where: { id: userId },
    });
  }

  private async checkEmail(email: string, userId: number = 0): Promise<void> {
    const existEmail = await this.prisma.users.findFirst({
      where: {
        email,
        id: { not: userId },
      },
    });
    if (existEmail) {
      throw new ConflictException('Email already exists');
    }
  }
}

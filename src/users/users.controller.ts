import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import {
  CreateUserDTO,
  GetUserDTO,
  GetUserParams,
  GetUsersDTO,
  getUsersQueryDTO,
  UpdateUserDTO,
} from './dto';
import { Prisma } from 'generated/prisma';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  @Get()
  getUsers(@Query() query: getUsersQueryDTO): Promise<GetUsersDTO> {
    return this.userService.getUsers(query);
  }

  @Get(':userId')
  getUserById(@Param() { userId }: GetUserParams): Promise<GetUserDTO> {
    return this.userService.getUserById(userId);
  }

  @Post()
  createUser(@Body() data: CreateUserDTO): Promise<number> {
    return this.userService.createUser(data);
  }

  @Put(':userId')
  updateUser(
    @Param() { userId }: GetUserParams,
    @Body() data: UpdateUserDTO,
  ): Promise<GetUserDTO> {
    return this.userService.updateUser(userId, data);
  }

  @Delete(':userId')
  delete(@Param() { userId }: GetUserParams): Promise<Prisma.BatchPayload> {
    return this.userService.deleteUser(userId);
  }
}

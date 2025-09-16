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
} from './dto';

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
  createUser(@Body() data: CreateUserDTO): Promise<CreateUserDTO> {
    return this.userService.createUser(data);
  }

  @Put(':userId')
  updateUser(
    @Param() { userId }: GetUserParams,
    @Body() data: CreateUserDTO,
  ): Promise<CreateUserDTO> {
    console.log('userId :>> ', userId);
    return this.userService.updateUser(data);
  }

  @Delete(':userId')
  delete(@Param() { userId }: GetUserParams): Promise<void> {
    return this.userService.deleteUser(userId);
  }
}

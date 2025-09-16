import { Injectable } from '@nestjs/common';
import { CreateUserDTO, GetUserDTO, GetUsersDTO } from './dto';

@Injectable()
export class UsersService {
  getUsers(query): Promise<GetUsersDTO> {
    return 'all users';
  }
  getUserById(userId): Promise<GetUserDTO> {
    return {};
  }

  createUser(data): Promise<CreateUserDTO> {
    return data;
  }

  updateUser(data): Promise<CreateUserDTO> {
    return data;
  }

  deleteUser(userId): Promise<void> {
    return;
  }
}

import {
  IsDate,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';
import { users_role } from '../../../generated/prisma';

export class UpdateUserDTO {
  @IsOptional()
  @IsEmail({}, { message: 'Некорректный email' })
  email: string;

  @IsOptional()
  @IsString({ message: 'Пароль должен быть строкой' })
  @Length(6, 100, { message: 'Пароль должен быть от 6 до 100 символов' })
  password: string;

  @IsOptional()
  @Length(2, 100, { message: 'Имя должно быть от 2 до 100 символов' })
  name: string;

  @IsOptional()
  @IsEnum(users_role, { message: 'Роль должна быть одной из: user, admin' })
  role: users_role;

  @IsOptional()
  @IsDate({ message: 'Дата рождения должна быть валидной датой' })
  birthday: Date;
}

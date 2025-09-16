import { IsDate, IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class CreateUserDTO {
  @IsEmail({}, { message: 'Некорректный email' })
  email: string;

  @IsString({ message: 'Пароль должен быть строкой' })
  @Length(6, 100, { message: 'Пароль должен быть от 6 до 100 символов' })
  password: string;

  @Length(2, 100, { message: 'Имя должно быть от 2 до 100 символов' })
  name: string;

  @IsString({ message: 'Роль должна быть строкой' })
  @IsOptional() // Если роль необязательна
  role: string;

  @IsOptional()
  @IsDate({ message: 'Дата рождения должна быть валидной датой' })
  birthday: Date;
}

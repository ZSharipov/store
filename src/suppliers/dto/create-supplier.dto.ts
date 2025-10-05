import { IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class CreateSupplierDto {
  @IsString()
  @Length(2, 100, { message: 'Имя должно быть от 2 до 100 символов' })
  name: string;

  @IsString()
  @IsEmail({}, { message: 'Некорректный email' })
  email: string;

  @IsString()
  @IsOptional()
  phone: string;

  @IsString()
  @IsOptional()
  street: string;

  @IsString()
  @IsOptional()
  city: string;

  @IsString()
  @IsOptional()
  country: string;
}

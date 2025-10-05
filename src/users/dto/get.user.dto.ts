import { Exclude } from 'class-transformer';
import { IsDate, IsNumber, IsString } from 'class-validator';

export class GetUserDTO {
  @IsNumber()
  id: number;

  @IsString()
  email: string;

  @IsString()
  name: string;

  @IsString()
  role: string;

  @IsDate()
  birthday: Date | null;

  @Exclude() // Это исключит password из ответа
  password?: string; // Добавьте, если password может быть в result
}

import { IsString } from 'class-validator';

export class GetSupplierDTO {
  @IsString()
  name: string;

  @IsString()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  street: string;

  @IsString()
  city: string;

  @IsString()
  country: string;
}

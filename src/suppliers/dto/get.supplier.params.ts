import { IsInt, Min } from 'class-validator';

export class GetSupplierParams {
  @IsInt({ message: 'ID должен быть целым числом' })
  @Min(1, { message: 'ID должен быть больше 0' })
  supplierId: number;
}

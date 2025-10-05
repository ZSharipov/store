import { PartialType } from '@nestjs/mapped-types';
import { CreateSupplierDto } from '../dto';

export class UpdateSupplierDto extends PartialType(CreateSupplierDto) {}

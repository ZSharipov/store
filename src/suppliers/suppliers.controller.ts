import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
import {
  CreateSupplierDto,
  GetSupplierDTO,
  GetSupplierParams,
  GetSuppliersDTO,
  UpdateSupplierDto,
} from './dto';
import { getUsersQueryDTO } from 'src/users/dto';

@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Post()
  createSupplier(@Body() createSupplierDto: CreateSupplierDto) {
    return this.suppliersService.createSupplier(createSupplierDto);
  }

  @Get()
  getSuppliers(@Query() query: getUsersQueryDTO): Promise<GetSuppliersDTO> {
    return this.suppliersService.getSuppliers(query);
  }

  @Get(':supplierId')
  getSupplierById(
    @Param() { supplierId }: GetSupplierParams,
  ): Promise<GetSupplierDTO> {
    return this.suppliersService.getSupplierById(supplierId);
  }

  @Patch(':supplierId')
  updateSupplier(
    @Param() { supplierId }: GetSupplierParams,
    @Body() updateSupplierDto: UpdateSupplierDto,
  ): Promise<GetSupplierDTO> {
    return this.suppliersService.updateSupplier(supplierId, updateSupplierDto);
  }

  @Delete(':supplierId')
  removeSupplier(@Param() { supplierId }: GetSupplierParams) {
    return this.suppliersService.removeSupplier(supplierId);
  }
}

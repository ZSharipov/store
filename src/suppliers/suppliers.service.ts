import { ConflictException, Injectable } from '@nestjs/common';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { getUsersQueryDTO } from 'src/users/dto';
import { GetSupplierDTO, GetSuppliersDTO } from './dto';
import { Prisma } from 'generated/prisma';

@Injectable()
export class SuppliersService {
  constructor(private readonly prisma: PrismaService) {}
  async createSupplier(data: CreateSupplierDto): Promise<number> {
    await this.checkName(data.name);
    const { id } = await this.prisma.suppliers.create({
      data,
    });
    return id;
  }

  async getSuppliers(query: getUsersQueryDTO): Promise<GetSuppliersDTO> {
    const count = await this.prisma.suppliers.count();
    const suppliers = await this.prisma.suppliers.findMany({
      take: query.take,
      skip: query.skip,
    });
    return { count: count, data: suppliers };
  }

  async getSupplierById(supplierId: number): Promise<GetSupplierDTO> {
    const supplier = await this.prisma.suppliers.findUnique({
      where: { id: supplierId },
    });
    return supplier;
  }

  async updateSupplier(
    supplierId: number,
    data: UpdateSupplierDto,
  ): Promise<GetSupplierDTO> {
    // Проверяем, существует ли запись
    const existingSupplier = await this.prisma.suppliers.findUnique({
      where: { id: supplierId },
    });

    if (!existingSupplier) {
      throw new ConflictException(`Supplier with ID ${supplierId} not found`);
    }

    data.name && (await this.checkName(data.name, supplierId));

    const result = await this.prisma.suppliers.update({
      data,
      where: { id: supplierId },
    });
    return result;
  }

  async removeSupplier(supplierId: number): Promise<Prisma.BatchPayload> {
    return await this.prisma.suppliers.deleteMany({
      where: { id: supplierId },
    });
  }

  private async checkName(name: string, supplierId: number = 0): Promise<void> {
    const existName = await this.prisma.suppliers.findFirst({
      where: {
        name,
        id: { not: supplierId },
      },
    });
    if (existName) {
      throw new ConflictException('Name already exists');
    }
  }
}

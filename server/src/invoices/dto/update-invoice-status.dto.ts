import { IsEnum, IsArray, IsOptional, IsNotEmpty, ArrayNotEmpty } from 'class-validator';
import { InvoiceStatus } from '../entities/invoice.entity';

export class UpdateInvoiceStatusDto {
  @IsEnum(InvoiceStatus, { message: 'Estado no válido' })
  @IsNotEmpty({ message: 'El estado es requerido'})
  status: InvoiceStatus;

  @IsArray({ message: 'Los IDs deben ser un array'})
  @ArrayNotEmpty({ message: 'Se debe proporcionar al menos un ID'})
  invoiceIds?: string[];
}


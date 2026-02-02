import {
  IsString,
  IsNumber,
  IsNotEmpty,
  IsEnum,
  IsDateString,
  Min,
} from 'class-validator';
import { Currency } from '../entities/invoice.entity';

export class CreateInvoiceDto {
  @IsString()
  @IsNotEmpty({ message: 'El deudor es requerido' })
  debtor: string;

  @IsString()
  @IsNotEmpty({ message: 'La referencia de factura es requerida' })
  invoiceRef: string;

  @IsNumber()
  @Min(0, { message: 'El importe debe ser positivo' })
  @IsNotEmpty({ message: 'El importe es requerido' })
  amount: number;

  @IsEnum(Currency, { message: 'Moneda no válida' })
  @IsNotEmpty({ message: 'La moneda es requerida' })
  currency: Currency;

  @IsDateString()
  @IsNotEmpty({ message: 'La fecha de expedición es requerida' })
  issueDate: Date;

  @IsDateString()
  @IsNotEmpty({ message: 'La fecha de vencimiento es requerida' })
  dueDate: Date;
}
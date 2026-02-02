import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { InvoiceStatus } from '../entities/invoice.entity';
import { Type } from 'class-transformer';

export enum SortField {
  DUE_DATE = 'dueDate',
  AMOUNT = 'amount',
  ISSUE_DATE = 'issueDate',
}

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class FindInvoicesDto {
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;

  @IsString()
  @IsOptional()
  debtor?: string;

  @IsNumber()
  @Type(() => Number)
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @IsNumber()
  @Type(() => Number)
  @Min(1)
  @IsOptional()
  limit?: number = 10;

  @IsEnum(SortField)
  @IsOptional()
  sortBy?: SortField = SortField.ISSUE_DATE;

  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder?: SortOrder = SortOrder.DESC;
}
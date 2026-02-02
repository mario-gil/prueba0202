import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { FindInvoicesDto } from './dto/find-invoices.dto';
import { UpdateInvoiceStatusDto } from './dto/update-invoice-status.dto';
import { CreateInvoiceDto } from './dto/create-invoice.dto';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  /**
   * GET /invoices - Obtener facturas con filtros, paginación y ordenación
   */
  @Get()
  findAll(@Query() findInvoicesDto: FindInvoicesDto) {
    return this.invoicesService.findAll(findInvoicesDto);
  }

  /**
   * GET /invoices/:id - Obtener una factura por ID
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.invoicesService.findOne(id);
  }

  /**
   * POST /invoices - Crear una nueva factura
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createInvoiceDto: CreateInvoiceDto) {
    return this.invoicesService.create(createInvoiceDto);
  }


  /**
   * PATCH /invoices/bulk-status - Actualizar estado de múltiples facturas
   */
  @Patch('bulk-status')
  updateStatus(@Body() updateInvoiceStatusDto: UpdateInvoiceStatusDto) {
    return this.invoicesService.updateStatus(updateInvoiceStatusDto);
  }

  /**
   * DELETE /invoices/:id - Eliminar una factura
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.invoicesService.remove(id);
  }
}
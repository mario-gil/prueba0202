import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Currency, Invoice, InvoiceStatus } from './entities/invoice.entity';
import { FindInvoicesDto, SortField, SortOrder } from './dto/find-invoices.dto';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceStatusDto } from './dto/update-invoice-status.dto';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private invoicesRepository: Repository<Invoice>,
  ) {}

  /**
 * - VALIDADO por defecto
 * - PENDIENTE si:
 *   1. Importe excede el límite según moneda:
 *      - EUR: 100000
 *      - USD: 120000
 *      - GBP: 90000
 *   2. Plazo > 60 días
 */
private calculateStatus(
  amount: number,
  currency: Currency,
  issueDate: Date,
  dueDate: Date,
): InvoiceStatus {
  const plazoDias = Math.floor(
    (new Date(dueDate).getTime() - new Date(issueDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const limits = {
    [Currency.EUR]: 100000,
    [Currency.USD]: 120000,
    [Currency.GBP]: 90000,
  };

  const exceedsAmountLimit = amount > limits[currency];
  
  if (exceedsAmountLimit || plazoDias > 60) {
    return InvoiceStatus.PENDING;
  }

  return InvoiceStatus.VALIDATED;
}

  /**
   * Obtener facturas con filtros, paginación y ordenación
   */
  async findAll(findInvoicesDto: FindInvoicesDto) {
    const { status, debtor, page, limit, sortBy, sortOrder } = findInvoicesDto;
    const skip = (page - 1) * limit;

    // Construir query
    const queryBuilder = this.invoicesRepository.createQueryBuilder('invoice');

    // Aplicar filtro por estado si existe
    if (status) {
      queryBuilder.where('invoice.status = :status', { status });
    }

    // Aplicar filtro por debtor (búsqueda parcial case-insensitive)
    if (debtor && debtor.trim() !== '') {
      queryBuilder.andWhere('LOWER(invoice.debtor) LIKE LOWER(:debtor)', {
        debtor: `%${debtor}%`,
      });
    }

    // Aplicar ordenación
    const order = {};
    order[`invoice.${sortBy}`] = sortOrder;
    queryBuilder.orderBy(order);

    // Aplicar paginación
    queryBuilder.skip(skip).take(limit);

    // Ejecutar query
    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Obtener una factura por ID
   */
  async findOne(id: string): Promise<Invoice> {
    const invoice = await this.invoicesRepository.findOne({ where: { id } });

    if (!invoice) {
      throw new NotFoundException(`Factura con ID ${id} no encontrada`);
    }

    return invoice;
  }

  /**
   * Crear una nueva factura
   * El estado se calcula automáticamente
   */
  async create(createInvoiceDto: CreateInvoiceDto): Promise<Invoice> {
    const { amount, currency, issueDate, dueDate, ...rest } = createInvoiceDto;

    // Calcular estado según reglas de negocio
    const status = this.calculateStatus(amount, currency, issueDate, dueDate);

    const invoice = this.invoicesRepository.create({
      ...rest,
      amount,
      currency,
      issueDate,
      dueDate,
      status,
    });

    return this.invoicesRepository.save(invoice);
  }

  /**
   * Actualizar estado de múltiples facturas
   * Solo facturas PENDIENTES pueden cambiar de estado
   */
  async updateStatus(updateInvoiceStatusDto: UpdateInvoiceStatusDto): Promise<{ updated: number }> {
    const { status, invoiceIds } = updateInvoiceStatusDto;

    if (!invoiceIds || invoiceIds.length === 0) {
      throw new BadRequestException('Se deben proporcionar IDs de facturas');
    }

    const result = await this.invoicesRepository
      .createQueryBuilder()
      .update(Invoice)
      .set({ status })
      .where('id IN (:...ids)', { ids: invoiceIds })
      .andWhere('status = :pending', { pending: InvoiceStatus.PENDING })
      .execute();

    return { updated: result.affected || 0 };
  }

  /**
   * Eliminar una factura
   */
  async remove(id: string): Promise<{ message: string }> {
    const invoice = await this.findOne(id);
    await this.invoicesRepository.remove(invoice);
    return { message: `Factura ${id} eliminada correctamente` };
  }
}
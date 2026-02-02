import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum InvoiceStatus {
  VALIDATED = 'VALIDADO',
  PENDING = 'PENDIENTE',
  REJECTED = 'RECHAZADO',
}

export enum Currency {
  EUR = 'EUR',
  USD = 'USD',
  GBP = 'GBP',
}

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: InvoiceStatus,
    default: InvoiceStatus.VALIDATED,
  })
  status: InvoiceStatus;

  @Column({ name: 'debtor', type: 'varchar', length: 255 })
  debtor: string;

  // 🔑 Mapear a la columna existente "invoice_ref"
  @Column({ name: 'invoice_ref', type: 'varchar', length: 50 })
  invoiceRef: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: number;

  @Column({
    type: 'enum',
    enum: Currency,
    default: Currency.EUR,
  })
  currency: Currency;

  // 🔑 Mapear a "issue_date"
  @Column({ name: 'issue_date', type: 'date' })
  issueDate: Date;

  // 🔑 Mapear a "due_date"
  @Column({ name: 'due_date', type: 'date' })
  dueDate: Date;

  // OJO: en tu SQL creaste "createdAt" y "updatedAt" (camelCase y entre comillas)
  // estas líneas ya funcionan con esos nombres exactos:
  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt: Date;
}
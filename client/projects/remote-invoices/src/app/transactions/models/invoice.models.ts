export enum InvoiceStatus {
  VALIDATED = 'VALIDADO',
  PENDING = 'PENDIENTE',
  REJECTED = 'RECHAZADO'
}

export enum Currency {
  EUR = 'EUR',
  USD = 'USD',
  GBP = 'GBP'
}

export interface Invoice {
  id: string;
  status: InvoiceStatus;
  debtor: string;
  invoiceRef: string;
  amount: number;
  currency: Currency;
  issueDate: Date;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
  selected?: boolean; // Para selección en la UI
}

export interface InvoiceResponse {
  data: Invoice[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FindInvoicesParams {
  status?: InvoiceStatus;
  page?: number;
  limit?: number;
  sortBy?: 'dueDate' | 'amount' | 'issueDate';
  sortOrder?: 'ASC' | 'DESC';
  debtor?: string;
}

export interface UpdateStatusRequest {
  status: InvoiceStatus;
  invoiceIds: string[];
}

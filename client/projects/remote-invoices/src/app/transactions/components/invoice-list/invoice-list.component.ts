import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SelectionModel } from '@angular/cdk/collections';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FindInvoicesParams, Invoice, InvoiceStatus, UpdateStatusRequest } from '../../models/invoice.models';
import { InvoiceService } from '../../services/invoice.service';

@Component({
  selector: 'app-invoice-list',
  templateUrl: './invoice-list.component.html',
  styleUrls: ['./invoice-list.component.scss'],
})
export class InvoiceListComponent implements OnInit, OnDestroy {
  displayedColumns = [
    'select',
    'status',
    'debtor',
    'invoiceRef',
    'amount',
    'currency',
    'issueDate',
    'dueDate',
    'actions'
  ];

  dataSource = new MatTableDataSource<Invoice>();
  selection = new SelectionModel<Invoice>(true, []);
  totalInvoices = 0;
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [5, 10, 20, 50];

  filters = {
    status: '' as InvoiceStatus | '',
    debtor: ''
  };

  sortState = {
    active: 'issueDate',
    direction: 'desc'
  };

  isLoading = false;
  selectedCompany = 'Tech Solutions SA';

  private destroyed$ = new Subject<void>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private invoiceService: InvoiceService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadInvoices();
  }

  ngOnDestroy() {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  onDebtorInput(event: any) {
  // athInput se dispara con cada pulsación de tecla
  // El evento probablemente contiene el valor en event.detail
  const value = event.detail || event.target?.value || '';
  this.filters.debtor = value;
  console.log('Input en tiempo real:', value);
}

onDebtorChange(event: any) {
  // athChange se dispara cuando se pierde el foco
  const value = event.detail || event.target?.value || '';
  this.filters.debtor = value;
  console.log('Cambio al perder foco:', value);
}

  loadInvoices() {
    this.isLoading = true;

    const params: FindInvoicesParams = {
      page: this.pageIndex + 1,
      limit: this.pageSize,
      sortBy: this.sortState.active as any,
      sortOrder: this.sortState.direction.toUpperCase() as 'ASC' | 'DESC'
    };

    if (this.filters.status) {
      params.status = this.filters.status;
    }

    if (this.filters.debtor) {
      params.debtor = this.filters.debtor;
    }

    this.invoiceService.getInvoices(params)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: (response) => {
          this.dataSource.data = response.data;
          this.totalInvoices = response.pagination.total;
          this.isLoading = false;

          // Mantener selección entre páginas
          this.syncSelection();
        },
        error: (error) => {
          console.error('Error loading invoices:', error);
          this.isLoading = false;
          this.showError('Error al cargar las facturas');
        }
      });
  }

  applyFilters() {
    this.pageIndex = 0;
    this.loadInvoices();
  }

  clearFilters() {
    this.filters = {
      status: '' as InvoiceStatus | '',
      debtor: ''
    };
    this.pageIndex = 0;
    this.loadInvoices();
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadInvoices();
  }

  onSortChange(sortState: Sort) {
    this.sortState.active = sortState.active;
    this.sortState.direction = sortState.direction;
    this.loadInvoices();
  }

  // Selección de facturas
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.filter(invoice => invoice.status === InvoiceStatus.PENDING).length;
    return numSelected === numRows && numRows > 0;
  }

  masterToggle() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      // Seleccionar solo las facturas PENDIENTES de la página actual
      this.dataSource.data.forEach(row => {
        if (row.status === InvoiceStatus.PENDING) {
          this.selection.select(row);
        }
      });
    }
  }

  canSelect(invoice: Invoice): boolean {
    return invoice.status === InvoiceStatus.PENDING;
  }

  // Sincronizar selección entre páginas
  private syncSelection() {
    const selectedIds = this.selection.selected.map(invoice => invoice.id);
    this.dataSource.data.forEach(row => {
      if (selectedIds.includes(row.id)) {
        this.selection.select(row);
      }
    });
  }

  getSelectedCount(): number {
    return this.selection.selected.length;
  }

  getSelectedInvoiceIds(): string[] {
    return this.selection.selected.map(invoice => invoice.id);
  }

  clearSelection() {
    this.selection.clear();
  }

  getStatusColor(status: InvoiceStatus): string {
    switch (status) {
      case InvoiceStatus.VALIDATED: return 'primary';
      case InvoiceStatus.PENDING: return 'accent';
      case InvoiceStatus.REJECTED: return 'warn';
      default: return '';
    }
  }

  formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('es-ES');
  }

  formatCurrency(amount: number, currency: string): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency
    }).format(amount);
  }

  private showError(message: string) {
    this.snackBar.open(message, 'Cerrar', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }

  validateSelectedInvoices() {
    const selectedIds = this.getSelectedInvoiceIds();

    if (selectedIds.length === 0) {
      this.showError('No hay facturas seleccionadas');
      return;
    }

    // Verificar que todas las facturas seleccionadas estén pendientes
    const nonPending = this.selection.selected.filter(inv => inv.status !== InvoiceStatus.PENDING);
    if (nonPending.length > 0) {
      this.showError('Solo se pueden validar facturas en estado PENDIENTE');
      return;
    }

    const updateRequest: UpdateStatusRequest = {
      invoiceIds: selectedIds,
      status: InvoiceStatus.VALIDATED
    };

    this.isLoading = true;
    this.invoiceService.updateInvoiceStatus(updateRequest)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: (response) => {
          this.showSuccess(`${response.updated} factura(s) validada(s) correctamente`);
          this.selection.clear();
          this.loadInvoices();
          this.clearFilters();
        },
        error: (error) => {
          console.error('Error updating invoice status:', error);
          this.isLoading = false;
          this.showError('Error al validar las facturas');
        }
      });
  }

  rejectSelectedInvoices() {
    const selectedIds = this.getSelectedInvoiceIds();

    if (selectedIds.length === 0) {
      this.showError('No hay facturas seleccionadas');
      return;
    }

    // Verificar que todas las facturas seleccionadas estén pendientes
    const nonPending = this.selection.selected.filter(inv => inv.status !== InvoiceStatus.PENDING);
    if (nonPending.length > 0) {
      this.showError('Solo se pueden rechazar facturas en estado PENDIENTE');
      return;
    }

    const updateRequest: UpdateStatusRequest = {
      invoiceIds: selectedIds,
      status: InvoiceStatus.REJECTED
    };

    this.isLoading = true;
    this.invoiceService.updateInvoiceStatus(updateRequest)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: (response) => {
          this.showSuccess(`${response.updated} factura(s) rechazada(s) correctamente`);
          this.selection.clear();
          this.loadInvoices();
          this.clearFilters();
        },
        error: (error) => {
          console.error('Error updating invoice status:', error);
          this.isLoading = false;
          this.showError('Error al rechazar las facturas');
        }
      });
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'Cerrar', {
      duration: 5000,
      panelClass: ['success-snackbar']
    });
  }

}

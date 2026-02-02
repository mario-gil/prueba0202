import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Invoice, FindInvoicesParams, InvoiceResponse, UpdateStatusRequest } from '../models/invoice.models';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private apiUrl = 'http://localhost:3000/invoices';

  constructor(private http: HttpClient) {}

  getInvoices(params: FindInvoicesParams): Observable<InvoiceResponse> {
    let httpParams = new HttpParams()
      .set('page', params.page?.toString() || '1')
      .set('limit', params.limit?.toString() || '10');

    if (params.status) {
      httpParams = httpParams.set('status', params.status);
    }

    if (params.sortBy) {
      httpParams = httpParams.set('sortBy', params.sortBy);
    }

    if (params.sortOrder) {
      httpParams = httpParams.set('sortOrder', params.sortOrder);
    }

    if (params.debtor && params.debtor.trim() !== '') {
      httpParams = httpParams.set('debtor', params.debtor.trim()); // Asegurar trim
    }

    return this.http.get<InvoiceResponse>(this.apiUrl, { params: httpParams });
  }

  updateInvoiceStatus(updateData: UpdateStatusRequest): Observable<any> {
      // Actualizar múltiples facturas
      return this.http.patch(`${this.apiUrl}/bulk-status`, updateData);

  }

  deleteInvoice(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

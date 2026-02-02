import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InvoiceListComponent } from './components/invoice-list/invoice-list.component';

const routes: Routes = [
  {
    path: '',
    component: InvoiceListComponent,
    data: { title: 'Transacciones' }
  },
  {
    path: '**',
    component: InvoiceListComponent,
    data: { title: 'Error de Transacción' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionsRoutingModule { }

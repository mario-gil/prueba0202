import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';

import { TransactionsRoutingModule } from './transactions-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { InvoiceService } from './services/invoice.service';
import { InvoiceListComponent } from './components/invoice-list/invoice-list.component';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTable, MatTableModule } from '@angular/material/table';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AletheiaComponentLibraryModule } from 'libs/@aletehia2/angular';

@NgModule({
  declarations: [InvoiceListComponent],
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatCardModule,
    MatListModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    TransactionsRoutingModule,
    MatPaginatorModule,
    MatCheckboxModule,
    MatTableModule,
    MatSnackBarModule,
    AletheiaComponentLibraryModule
  ],
  providers: [InvoiceService],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA // ✅ Esto permite elementos custom
  ],
})
export class TransactionsModule {}




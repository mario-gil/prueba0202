import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';

// Stencil Custom Elements
import { defineCustomElements } from 'libs/@aletehia2/core/loader';
import { AletheiaComponentLibraryModule } from 'libs/@aletehia2/angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { GlobalErrorModule } from './components/global-error/global-error.module';
import { HttpClient, HttpHandler, provideHttpClient } from '@angular/common/http';
import { MaterialModule } from './shared/material.module';
import { SidebarComponent } from './components/sidebar/sidebar.component';

defineCustomElements(window)

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SidebarComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CommonModule,
    AppRoutingModule,
    GlobalErrorModule,
    AletheiaComponentLibraryModule,
    MaterialModule
  ],
  providers: [
    provideHttpClient()
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

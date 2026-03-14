import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';


import { SupplierComponent } from '../Supplier/app.SupplierComponent';
import {RouterModule} from '@angular/router'
import { SupplierRoutes } from '../Routing/app.SupplierRouting';
import { CommonModule } from '@angular/common';


@NgModule({
  declarations: [
    SupplierComponent
  ],
  imports: [
    RouterModule.forChild(SupplierRoutes),
    CommonModule,
    FormsModule
    
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [SupplierComponent]
})
export class SupplierModule { }

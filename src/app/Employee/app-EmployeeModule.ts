import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';
import { EmployeeComponent } from '../Employee/app.EmployeeComponent';

import {RouterModule} from '@angular/router'
import { EmployeeRoutes } from '../Routing/app.EmployeeRouting';
import { GridComponent } from "../Utility/app.GridComponent";


@NgModule({
  declarations: [
    EmployeeComponent,
    GridComponent  
  ],
  imports: [
    RouterModule.forChild(EmployeeRoutes),
    FormsModule,
    ReactiveFormsModule,
    CommonModule
],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [EmployeeComponent]
})
export class EmployeeModule { }

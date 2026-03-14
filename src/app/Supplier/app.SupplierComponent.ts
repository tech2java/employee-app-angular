import { Component, signal } from '@angular/core';
import {  BaseLogger } from '../Utility/app.Logger';

@Component({
  selector: 'app-supplier',
  templateUrl: './app.SupplierView.html',
  standalone: false,
})
export class SupplierComponent {
  protected readonly title = signal('employee-app');

  logObj!: BaseLogger ;
  
    constructor(_logger: BaseLogger){
      this.logObj = _logger;
      this.logObj.Log();
    }


}

import { Component, signal,Injector } from '@angular/core';
import { Employee } from './app.EmployeeModel';

import { BaseLogger } from '../Utility/app.Logger';

@Component({
  selector: 'app-home',
  templateUrl: './app.EmployeeView.html',
  standalone: false,
  styleUrl: './app.css'
})
export class EmployeeComponent {
  protected readonly title = signal('employee-app');

  EmployeeModel: Employee = new Employee();
  Employees: Array<Employee> = new Array;

  logObj!: BaseLogger;

  constructor(_inj: Injector){
    this.logObj = _inj.get('2');
    this.logObj.Log();
  }

  SelectedEmployee(_selectedEmployee: any){
    this.EmployeeModel = _selectedEmployee as Employee;
  }

  Add(){

    // Sync model properties from form values
  this.EmployeeModel.EmployeeName = this.EmployeeModel.formCustomerGroup.get('EmployeeName')?.value || '';
  this.EmployeeModel.EmployeeCode = this.EmployeeModel.formCustomerGroup.get('EmployeeCode')?.value || '';
  this.EmployeeModel.EmployeeAddress = this.EmployeeModel.formCustomerGroup.get('EmployeeAddress')?.value || '';

    this.Employees.push(this.EmployeeModel);
    this.EmployeeModel = new Employee();

  }

}

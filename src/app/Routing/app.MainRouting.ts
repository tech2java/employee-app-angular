import { Routes } from '@angular/router';

import { HomeComponent } from '../Home/app.HomeComponent';

export const MainRoutes = [

    { path: 'Home', component: HomeComponent },
    { path: 'Employee', loadChildren: () => import('../Employee/app-EmployeeModule').then(m => m.EmployeeModule) },
    { path: 'Supplier', loadChildren: () => import('../Supplier/app-SupplierModule').then(m => m.SupplierModule) },
    { path: '', component: HomeComponent }
    
];
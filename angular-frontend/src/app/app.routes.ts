import { provideRouter, Routes } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { CreateEmployee } from './create-employee/create-employee';

export const routes: Routes = [
    {path: '', redirectTo: 'employees', pathMatch: 'full'},
    { path: 'employees', component: EmployeeList },
    { path: 'create-employee', component: CreateEmployee },
];

export const AppRoutes = provideRouter(routes);

bootstrapApplication(App, {
    providers: [AppRoutes,
        provideHttpClient()
    ]
});

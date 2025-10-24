import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Employee } from "../models/employee.model";

@Injectable({
    providedIn: 'root'
})
export class EmployeeService{
    
    private apiUrl = 'http://localhost:8080/api/v1/employees';

    constructor(private http: HttpClient){}

    getEmployees(): Observable<Employee[]>{
        return this.http.get<Employee[]>(this.apiUrl);
    }

    createEmployee(employee: FormData): Observable<any> {
      return this.http.post(this.apiUrl, employee); 
    }

    deleteEmployee(id: number): Observable<Object>{
        return this.http.delete(this.apiUrl+ "/"+ id);
    }
}
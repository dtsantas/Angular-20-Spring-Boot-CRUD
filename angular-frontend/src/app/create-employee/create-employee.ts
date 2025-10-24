import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-employee',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  providers: [EmployeeService],
  templateUrl: './create-employee.html',
  styleUrls: ['./create-employee.css']
})
export class CreateEmployee {

  employeeForm!: FormGroup;
  
constructor(
  private fb: FormBuilder,
  private employeeService: EmployeeService,
  private router: Router
){
  this.employeeForm = this.fb.group({
    firstname: ['', Validators.required],
    lastname: ['', Validators.required],
    emailId: ['', [Validators.required, Validators.email]]
  })
}
createEmployee(): void {
  if (this.employeeForm.invalid) return

  this.employeeService.createEmployee(this.employeeForm.value).subscribe(()=> {
    this.router.navigate(['']);
  })
}
}

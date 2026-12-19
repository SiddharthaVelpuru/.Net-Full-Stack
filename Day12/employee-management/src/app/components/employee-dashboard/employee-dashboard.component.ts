import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Employee, EmployeeService, Task } from '../../services/employee.service';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.css',
})
export class EmployeeDashboardComponent {
  profile: Employee | undefined;
  tasks: Task[];

  constructor(public auth: AuthService, private employeeService: EmployeeService) {
    const email = this.auth.user()?.email ?? '';
    this.profile = this.employeeService.getByEmail(email);
    this.tasks = this.employeeService.tasks;
  }
}

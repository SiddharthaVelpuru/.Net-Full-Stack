import { Injectable, signal } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  salary: number;
}

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: number;
  title: string;
  dueDate: string;
  status: TaskStatus;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  // Static data - no backend required
  readonly employees = signal<Employee[]>([
    { id: 1, name: 'Anil Sharma', email: 'anil@company.com', department: 'Engineering', designation: 'Senior Developer', salary: 85000 },
    { id: 2, name: 'Ravi Kumar', email: 'employee@gmail.com', department: 'Engineering', designation: 'Software Engineer', salary: 60000 },
    { id: 3, name: 'Sneha Reddy', email: 'sneha@company.com', department: 'Design', designation: 'UI/UX Designer', salary: 55000 },
    { id: 4, name: 'Priya Nair', email: 'priya@company.com', department: 'HR', designation: 'HR Executive', salary: 48000 },
    { id: 5, name: 'Karthik Rao', email: 'karthik@company.com', department: 'Finance', designation: 'Accountant', salary: 52000 },
    { id: 6, name: 'Meena Iyer', email: 'meena@company.com', department: 'Engineering', designation: 'QA Engineer', salary: 50000 },
  ]);

  readonly tasks: Task[] = [
    { id: 1, title: 'Complete Angular routing module', dueDate: '2026-12-22', status: 'Completed' },
    { id: 2, title: 'Fix login page validation bugs', dueDate: '2026-12-24', status: 'In Progress' },
    { id: 3, title: 'Write unit tests for AuthService', dueDate: '2026-12-28', status: 'Pending' },
    { id: 4, title: 'Prepare sprint demo slides', dueDate: '2026-12-30', status: 'Pending' },
  ];

  private nextId = 7;

  getByEmail(email: string): Employee | undefined {
    return this.employees().find((e) => e.email === email);
  }

  add(data: Omit<Employee, 'id'>): void {
    this.employees.update((list) => [...list, { ...data, id: this.nextId++ }]);
  }

  update(updated: Employee): void {
    this.employees.update((list) => list.map((e) => (e.id === updated.id ? updated : e)));
  }

  delete(id: number): void {
    this.employees.update((list) => list.filter((e) => e.id !== id));
  }
}

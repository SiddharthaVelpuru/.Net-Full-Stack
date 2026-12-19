import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee, EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css',
})
export class EmployeeListComponent {
  showForm = false;
  editingId: number | null = null;
  form: Omit<Employee, 'id'> = this.emptyForm();

  constructor(public employeeService: EmployeeService) {}

  private emptyForm(): Omit<Employee, 'id'> {
    return { name: '', email: '', department: '', designation: '', salary: 0 };
  }

  onAdd(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.showForm = true;
  }

  onEdit(emp: Employee): void {
    const { id, ...rest } = emp;
    this.editingId = id;
    this.form = { ...rest };
    this.showForm = true;
  }

  onDelete(emp: Employee): void {
    if (confirm(`Delete ${emp.name}?`)) {
      this.employeeService.delete(emp.id);
    }
  }

  onSave(): void {
    if (!this.form.name || !this.form.email) {
      return;
    }
    if (this.editingId === null) {
      this.employeeService.add(this.form);
    } else {
      this.employeeService.update({ id: this.editingId, ...this.form });
    }
    this.onCancel();
  }

  onCancel(): void {
    this.showForm = false;
    this.editingId = null;
    this.form = this.emptyForm();
  }
}

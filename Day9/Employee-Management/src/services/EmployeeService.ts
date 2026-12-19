import { Employee, Role } from "../models/Employee";
import Department from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";

export class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  @LogMethod
  addEmployee(employee: Employee): boolean {
    if (this.employees.some((e) => e.id === employee.id)) {
      console.log(`Employee with id ${employee.id} already exists.`);
      return false;
    }
    this.employees.push(employee);
    return true;
  }

  @LogMethod
  updateSalary(id: number, newSalary: number): boolean {
    const employee = this.findEmployee(id);
    if (!employee || newSalary <= 0) {
      return false;
    }
    employee.salary = newSalary;
    return true;
  }

  // Union-type parameter: search by numeric id or by email string.
  findEmployee(idOrEmail: number | string): Employee | undefined {
    if (typeof idOrEmail === "number") {
      return this.employees.find((e) => e.id === idOrEmail);
    }
    return this.employees.find((e) => e.email === idOrEmail);
  }

  removeEmployee(id: number): boolean {
    const before = this.employees.length;
    this.employees = this.employees.filter((e) => e.id !== id);
    return this.employees.length < before;
  }

  getEmployeesByRole(role: Role): Employee[] {
    return this.employees.filter((e) => e.role === role);
  }

  addDepartment(department: Department): void {
    this.departments.push(department);
  }

  assignToDepartment(employeeId: number, departmentId: number): boolean {
    const employee = this.findEmployee(employeeId);
    const department = this.departments.find((d) => d.id === departmentId);
    if (!employee || !department) {
      return false;
    }
    department.addEmployee(employee);
    return true;
  }

  getTotalPayroll(): number {
    return this.employees.reduce((sum, e) => sum + e.salary, 0);
  }

  getAllEmployees(): Employee[] {
    return [...this.employees];
  }

  getAllDepartments(): Department[] {
    return [...this.departments];
  }
}

export default EmployeeService;

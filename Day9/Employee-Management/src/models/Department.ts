import { Employee } from "./Employee";
import { Manager } from "./Manager";

// Default export: imported without braces in other files.
export default class Department {
  public employees: Employee[] = [];
  public manager?: Manager;

  constructor(public id: number, public name: string) {}

  assignManager(manager: Manager): void {
    this.manager = manager;
  }

  addEmployee(employee: Employee): void {
    this.employees.push(employee);
  }

  getEmployeeCount(): number {
    return this.employees.length;
  }

  getTotalSalary(): number {
    return this.employees.reduce((total, emp) => total + emp.salary, 0);
  }
}

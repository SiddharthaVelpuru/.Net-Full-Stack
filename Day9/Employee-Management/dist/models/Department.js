"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Default export: imported without braces in other files.
class Department {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.employees = [];
    }
    assignManager(manager) {
        this.manager = manager;
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    getEmployeeCount() {
        return this.employees.length;
    }
    getTotalSalary() {
        return this.employees.reduce((total, emp) => total + emp.salary, 0);
    }
}
exports.default = Department;

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        this.employees = [];
        this.departments = [];
    }
    addEmployee(employee) {
        if (this.employees.some((e) => e.id === employee.id)) {
            console.log(`Employee with id ${employee.id} already exists.`);
            return false;
        }
        this.employees.push(employee);
        return true;
    }
    updateSalary(id, newSalary) {
        const employee = this.findEmployee(id);
        if (!employee || newSalary <= 0) {
            return false;
        }
        employee.salary = newSalary;
        return true;
    }
    // Union-type parameter: search by numeric id or by email string.
    findEmployee(idOrEmail) {
        if (typeof idOrEmail === "number") {
            return this.employees.find((e) => e.id === idOrEmail);
        }
        return this.employees.find((e) => e.email === idOrEmail);
    }
    removeEmployee(id) {
        const before = this.employees.length;
        this.employees = this.employees.filter((e) => e.id !== id);
        return this.employees.length < before;
    }
    getEmployeesByRole(role) {
        return this.employees.filter((e) => e.role === role);
    }
    addDepartment(department) {
        this.departments.push(department);
    }
    assignToDepartment(employeeId, departmentId) {
        const employee = this.findEmployee(employeeId);
        const department = this.departments.find((d) => d.id === departmentId);
        if (!employee || !department) {
            return false;
        }
        department.addEmployee(employee);
        return true;
    }
    getTotalPayroll() {
        return this.employees.reduce((sum, e) => sum + e.salary, 0);
    }
    getAllEmployees() {
        return [...this.employees];
    }
    getAllDepartments() {
        return [...this.departments];
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
exports.default = EmployeeService;

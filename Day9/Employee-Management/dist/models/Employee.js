"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = require("../decorators/LogClass");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(id, name, email, salary, role) {
        this.isActive = true;
        this.skills = [];
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
        this.role = role;
    }
    addSkill(skill) {
        this.skills.push(skill);
    }
    getDetails() {
        return `#${this.id} ${this.name} (${this.role}) - ${this.email} - Rs.${this.salary}`;
    }
    // Needed because the @Required accessors live on the prototype,
    // so JSON.stringify would otherwise skip id, name and email.
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            salary: this.salary,
            role: this.role,
            isActive: this.isActive,
            skills: this.skills,
            contact: this.contact,
            address: this.address,
        };
    }
};
exports.Employee = Employee;
__decorate([
    Required_1.Required
], Employee.prototype, "id", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
exports.Employee = Employee = __decorate([
    LogClass_1.LogClass
], Employee);
// Default export as well, so both import styles can be shown.
exports.default = Employee;

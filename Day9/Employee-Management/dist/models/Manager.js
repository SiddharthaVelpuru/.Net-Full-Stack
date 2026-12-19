"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = require("./Employee");
class Manager extends Employee_1.Employee {
    constructor(id, name, email, salary) {
        super(id, name, email, salary, "Manager");
        this.teamMembers = [];
    }
    addTeamMember(employee) {
        this.teamMembers.push(employee);
    }
    getTeamSize() {
        return this.teamMembers.length;
    }
    getTeamNames() {
        return this.teamMembers.map((member) => member.name);
    }
}
exports.Manager = Manager;
exports.default = Manager;

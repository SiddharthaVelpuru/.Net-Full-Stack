"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Named imports, default imports, and multiple classes from different modules.
const Employee_1 = require("./models/Employee");
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
const Required_1 = require("./decorators/Required");
function section(title) {
    console.log(`\n===== ${title} =====`);
}
function printEmployee(emp) {
    const contact = emp.contact !== undefined ? emp.contact : "N/A"; // optional property
    const city = emp.address ? emp.address.city : "N/A";
    console.log(`${emp.id} | ${emp.name} | ${emp.role} | Rs.${emp.salary} | contact: ${contact} | city: ${city}`);
}
function main() {
    const service = new EmployeeService_1.default();
    section("1. Create departments and manager");
    const engineering = new Department_1.default(1, "Engineering");
    const hr = new Department_1.default(2, "Human Resources");
    service.addDepartment(engineering);
    service.addDepartment(hr);
    const manager = new Manager_1.default(100, "Ravi Kumar", "ravi.kumar@company.com", 120000);
    engineering.assignManager(manager);
    console.log(`Manager of ${engineering.name}: ${manager.name}`);
    section("2. Add employees (LogMethod on addEmployee)");
    const anil = new Employee_1.Employee(101, "Anil Sharma", "anil@company.com", 60000, "Developer");
    anil.addSkill("TypeScript");
    anil.addSkill("Node.js");
    anil.contact = "9876543210"; // string
    const priya = new Employee_1.Employee(102, "Priya Reddy", "priya@company.com", 55000, "Tester");
    priya.contact = 9123456780; // number (union type)
    priya.address = { city: "Hyderabad", state: "Telangana" };
    const sneha = new Employee_1.Employee(103, "Sneha Rao", "sneha@company.com", 50000, "HR");
    service.addEmployee(manager);
    service.addEmployee(anil);
    service.addEmployee(priya);
    service.addEmployee(sneha);
    service.addEmployee(anil); // duplicate id -> returns false
    section("3. Assign to departments and team");
    service.assignToDepartment(101, 1);
    service.assignToDepartment(102, 1);
    service.assignToDepartment(103, 2);
    manager.addTeamMember(anil);
    manager.addTeamMember(priya);
    console.log(`${manager.name}'s team (${manager.getTeamSize()}): ${manager.getTeamNames().join(", ")}`);
    section("4. Update salary (LogMethod on updateSalary)");
    service.updateSalary(101, 70000);
    service.updateSalary(999, 40000); // unknown id -> false
    section("5. Property decorator validation (Required)");
    const invalidInputs = [
        [201, "", "empty@company.com"], // missing name
        [202, "No Email", "   "], // blank email
    ];
    for (const [id, name, email] of invalidInputs) {
        try {
            new Employee_1.Employee(id, name, email, 30000, "Developer");
        }
        catch (error) {
            if (error instanceof Required_1.ValidationError) {
                console.log(`Rejected employee ${id}: ${error.message}`);
            }
            else {
                throw error;
            }
        }
    }
    section("6. Search using a union-type parameter");
    const byId = service.findEmployee(102);
    const byEmail = service.findEmployee("sneha@company.com");
    console.log(`By id 102      : ${byId ? byId.getDetails() : "not found"}`);
    console.log(`By email sneha : ${byEmail ? byEmail.getDetails() : "not found"}`);
    section("7. Employees by role");
    const roles = ["Developer", "Tester", "HR"];
    roles.forEach((role) => {
        const names = service.getEmployeesByRole(role).map((e) => e.name);
        console.log(`${role}: ${names.join(", ") || "none"}`);
    });
    section("8. Employee list (optional properties)");
    service.getAllEmployees().forEach((emp) => printEmployee(emp.toJSON()));
    section("9. Department summary");
    service.getAllDepartments().forEach((dept) => {
        console.log(`${dept.name}: ${dept.getEmployeeCount()} employee(s), total salary Rs.${dept.getTotalSalary()}` +
            (dept.manager ? `, manager: ${dept.manager.name}` : ""));
    });
    console.log(`Total payroll: Rs.${service.getTotalPayroll()}`);
}
main();

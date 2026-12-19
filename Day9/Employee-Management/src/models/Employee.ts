import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

// ---- Type alias with a union of string literals ----
export type Role = "Developer" | "Tester" | "Designer" | "HR" | "Manager";

// ---- Type alias for an object shape ----
export type Address = {
  city: string;
  state: string;
};

// ---- Interface with an optional property and a union-typed property ----
export interface IEmployee {
  id: number;
  name: string;
  email: string;
  salary: number;
  role: Role;
  isActive: boolean;
  skills: string[];
  contact?: string | number; // optional + union type
  address?: Address; // optional object
}

@LogClass
export class Employee implements IEmployee {
  @Required public id: number;
  @Required public name: string;
  @Required public email: string;

  public salary: number;
  public role: Role;
  public isActive: boolean = true;
  public skills: string[] = [];
  public contact?: string | number;
  public address?: Address;

  constructor(id: number, name: string, email: string, salary: number, role: Role) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.salary = salary;
    this.role = role;
  }

  addSkill(skill: string): void {
    this.skills.push(skill);
  }

  getDetails(): string {
    return `#${this.id} ${this.name} (${this.role}) - ${this.email} - Rs.${this.salary}`;
  }

  // Needed because the @Required accessors live on the prototype,
  // so JSON.stringify would otherwise skip id, name and email.
  toJSON(): IEmployee {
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
}

// Default export as well, so both import styles can be shown.
export default Employee;

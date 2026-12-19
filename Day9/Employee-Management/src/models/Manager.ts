import { Employee } from "./Employee";

export class Manager extends Employee {
  public teamMembers: Employee[] = [];

  constructor(id: number, name: string, email: string, salary: number) {
    super(id, name, email, salary, "Manager");
  }

  addTeamMember(employee: Employee): void {
    this.teamMembers.push(employee);
  }

  getTeamSize(): number {
    return this.teamMembers.length;
  }

  getTeamNames(): string[] {
    return this.teamMembers.map((member) => member.name);
  }
}

export default Manager;

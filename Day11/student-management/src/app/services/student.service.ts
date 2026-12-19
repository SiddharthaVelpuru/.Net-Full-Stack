import { Injectable } from '@angular/core';
import { STUDENTS } from '../data/students.data';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  getAll(): Student[] {
    return STUDENTS;
  }

  getById(id: number): Student | undefined {
    return STUDENTS.find((student) => student.id === id);
  }

  getByDepartment(department: string | null): Student[] {
    if (!department) {
      return STUDENTS;
    }
    return STUDENTS.filter(
      (student) => student.department.toLowerCase() === department.toLowerCase(),
    );
  }
}

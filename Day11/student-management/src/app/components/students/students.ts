import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { map } from 'rxjs';
import { StudentCard } from '../student-card/student-card';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-students',
  imports: [StudentCard, RouterLink, RouterLinkActive],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  readonly departments = ['CSE', 'ECE', 'IT', 'EEE', 'MECH', 'CIVIL'];

  // Reads ?department=... from the URL using ActivatedRoute
  readonly department = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('department'))),
    { initialValue: this.route.snapshot.queryParamMap.get('department') },
  );

  // Students to display (all, or only the selected department)
  readonly students = computed(() => this.studentService.getByDepartment(this.department()));
}

import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Students } from './components/students/students';
import { StudentDetails } from './components/student-details/student-details';

export const routes: Routes = [
  // Redirect the empty path to /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Static routes
  { path: 'home', component: Home },
  { path: 'about', component: About },

  // /students and /students?department=CSE  (query parameter route)
  { path: 'students', component: Students },

  // /students/101  (dynamic route)
  { path: 'students/:id', component: StudentDetails },

  // Anything else goes back to home
  { path: '**', redirectTo: 'home' },
];

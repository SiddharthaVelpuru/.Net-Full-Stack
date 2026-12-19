import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export type Role = 'ADMIN' | 'EMPLOYEE';

export interface AuthUser {
  email: string;
  name: string;
  role: Role;
}

interface Credential extends AuthUser {
  password: string;
}

const STORAGE_KEY = 'authUser';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Static credentials (practice only - never do this in a real application)
  private readonly credentials: Credential[] = [
    { email: 'admin@gmail.com', password: 'Admin@123', name: 'Admin User', role: 'ADMIN' },
    { email: 'employee@gmail.com', password: 'Employee@123', name: 'Ravi Kumar', role: 'EMPLOYEE' },
  ];

  // Signal so the header and other components update instantly on login/logout
  readonly user = signal<AuthUser | null>(this.readStoredUser());

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    const match = this.credentials.find(
      (c) => c.email === email.trim().toLowerCase() && c.password === password
    );
    if (!match) {
      return false;
    }
    const { password: _pw, ...user } = match;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem('role', user.role);
    this.user.set(user);
    return true;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('role');
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.user() !== null;
  }

  getRole(): Role | null {
    return this.user()?.role ?? null;
  }

  homeRouteFor(role: Role | null): string {
    if (role === 'ADMIN') return '/admin/dashboard';
    if (role === 'EMPLOYEE') return '/employee/dashboard';
    return '/login';
  }

  private readStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}

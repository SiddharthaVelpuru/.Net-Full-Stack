import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, Role } from '../services/auth.service';

// Checks the role declared in the route's `data: { role: 'ADMIN' }`
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  const requiredRole = route.data['role'] as Role | undefined;
  if (!requiredRole || auth.getRole() === requiredRole) {
    return true;
  }
  return router.createUrlTree(['/unauthorized']);
};

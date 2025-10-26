import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../AuthService/auth-service.service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthServiceService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    if (state.url === '/login' || state.url === '/register' || state.url === '') {
      router.navigateByUrl('/blogs');
      return false;
    }
    return true;
  } else {
    // allow login and register without token
    if (state.url === '/login' || state.url === '/register') {
      return true;
    }
    router.navigateByUrl('/login');
    return false;
  }
};

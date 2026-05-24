import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);

  const userData = localStorage.getItem('user');

  if (userData) {

    const user = JSON.parse(userData);

    if (user.role === 'Admin') {
      return true;
    }

  }

  router.navigate(['/dashboard']);

  return false;

};

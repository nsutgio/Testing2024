import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

export const loginGuard: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.isLoggedIn()) {
        // Already logged in → redirect to dashboard
        router.navigate(['/dashboard']);
        return false;
    }

    // Not logged in → allow access
    return true;
};

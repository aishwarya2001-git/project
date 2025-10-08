import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

// ------------------ Guards ------------------

// Auth Guard: checks if logged in
export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};

// Admin Guard: only allows admin
export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && authService.isAdmin()) {
    return true;
  } else {
    router.navigate(['/dashboard']); // redirect to user dashboard if not admin
    return false;
  }
};

// User Guard: only allows non-admin users
export const userGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && !authService.isAdmin()) {
    return true;
  } else {
    router.navigate(['/admin']); // redirect to admin dashboard if admin
    return false;
  }
};

// ------------------ Routes ------------------

export const routes: Routes = [
  // Public routes
  {
    path: '',
    loadComponent: () =>
      import('./components/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/auth/login.component').then((m) => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./components/auth/register.component').then(
        (m) => m.RegisterComponent
      )
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./app/aboutus/aboutus').then((m) => m.AboutUsComponent)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./app/contactus/contactus').then((m) => m.ContactUsComponent)
  },

  // User routes
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/user/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
    canActivate: [authGuard, userGuard]
  },
  {
    path: 'rooms',
    loadComponent: () =>
      import('./components/user/room-list.component').then(
        (m) => m.RoomListComponent
      ),
    canActivate: [authGuard, userGuard]
  },
  {
    path: 'book/:id',
    loadComponent: () =>
      import('./components/user/booking-form.component').then(
        (m) => m.BookingFormComponent
      ),
    canActivate: [authGuard, userGuard]
  },

  // Admin routes
  {
    path: 'admin',
    loadComponent: () =>
      import('./components/admin/admin-dashboard.component').then(
        (m) => m.AdminDashboardComponent
      ),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'admin/rooms',
    loadComponent: () =>
      import('./components/admin/room-management.component').then(
        (m) => m.RoomManagementComponent
      ),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'admin/bookings',
    loadComponent: () =>
      import('./components/admin/booking-management.component').then(
        (m) => m.BookingManagementComponent
      ),
    canActivate: [authGuard, adminGuard]
  },

  // Fallback route
  {
    path: '**',
    redirectTo: ''
  }
];

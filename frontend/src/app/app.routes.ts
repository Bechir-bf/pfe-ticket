import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';
import { superAdminGuard } from './core/guards/super-admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'events',
    loadComponent: () =>
      import('./features/events/event-list/event-list.component').then(
        (m) => m.EventListComponent
      ),
  },
  {
    path: 'event/:id',
    loadComponent: () =>
      import('./features/events/event-detail/evenement-detail.component').then(
        (m) => m.EvenementDetailComponent
      ),
  },
  {
    path: 'event/new',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/events/event-form/event-form.component').then(
        (m) => m.EventFormComponent
      ),
    data: { adminZone: false },
  },
  {
    path: 'event/edit/:id',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/events/event-form/event-form.component').then(
        (m) => m.EventFormComponent
      ),
    data: { adminZone: false },
  },

  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/admin-layout.component').then(
        (m) => m.AdminLayoutComponent
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent
          ),
      },
      {
        path: 'events',
        loadComponent: () =>
          import('./features/admin/admin-events-table.component').then(
            (m) => m.AdminEventsTableComponent
          ),
      },
      {
        path: 'events/new',
        loadComponent: () =>
          import('./features/events/event-form/event-form.component').then(
            (m) => m.EventFormComponent
          ),
        data: { adminZone: true },
      },
      {
        path: 'events/edit/:id',
        loadComponent: () =>
          import('./features/events/event-form/event-form.component').then(
            (m) => m.EventFormComponent
          ),
        data: { adminZone: true },
      },
      {
        path: 'reservations',
        loadComponent: () =>
          import('./features/admin/admin-reservations.component').then(
            (m) => m.AdminReservationsComponent
          ),
      },
    ],
  },

  {
    path: 'super-admin',
    canActivate: [superAdminGuard],
    loadComponent: () =>
      import('./features/super-admin/super-admin-layout.component').then(
        (m) => m.SuperAdminLayoutComponent
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/super-admin/super-admin-dashboard.component').then(
            (m) => m.SuperAdminDashboardComponent
          ),
      },
      {
        path: 'admins',
        loadComponent: () =>
          import('./features/super-admin/super-admin-admins.component').then(
            (m) => m.SuperAdminAdminsComponent
          ),
      },
      {
        path: 'activity',
        loadComponent: () =>
          import('./features/super-admin/super-admin-activity.component').then(
            (m) => m.SuperAdminActivityComponent
          ),
      },
    ],
  },

  {
    path: 'reserve/:id',
    loadComponent: () =>
      import('./features/reservations/reserve/reserve.component').then(
        (m) => m.ReserveComponent
      ),
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(
        (m) => m.LoginComponent
      ),
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then(
        (m) => m.RegisterComponent
      ),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/auth/profile/profile.component').then(
        (m) => m.ProfileComponent
      ),
  },

  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component').then(
        (m) => m.ContactComponent
      ),
  },

  {
    path: 'components-demo',
    loadComponent: () =>
      import('./features/components-demo/components-demo.component').then(
        (m) => m.ComponentsDemoComponent
      ),
  },

  {
    path: '**',
    redirectTo: '',
  },
];

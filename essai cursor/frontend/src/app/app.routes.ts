import { Routes } from '@angular/router';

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
    loadComponent: () =>
      import('./features/events/event-form/event-form.component').then(
        (m) => m.EventFormComponent
      ),
  },
  {
    path: 'event/edit/:id',
    loadComponent: () =>
      import('./features/events/event-form/event-form.component').then(
        (m) => m.EventFormComponent
      ),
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

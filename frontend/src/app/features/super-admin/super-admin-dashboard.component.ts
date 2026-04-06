import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-super-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container-fluid">
      <h1 class="h3 mb-3">Super-administration</h1>
      <p class="text-muted mb-4">
        Gérez les comptes administrateurs et consultez le journal des actions
        effectuées dans l’application.
      </p>
      <div class="d-flex flex-wrap gap-2">
        <a routerLink="/super-admin/admins" class="btn btn-dark"
          >Gestion des administrateurs</a
        >
        <a routerLink="/super-admin/activity" class="btn btn-outline-dark"
          >Journal d’activité</a
        >
        <a routerLink="/admin/dashboard" class="btn btn-outline-secondary"
          >Tableau de bord admin (stats)</a
        >
      </div>
    </div>
  `,
})
export class SuperAdminDashboardComponent {}

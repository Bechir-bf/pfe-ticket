import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AdminStatsService,
  ReservationDashboardStats,
} from '../../core/services/admin-stats.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
})
export class AdminDashboardComponent implements OnInit {
  stats: ReservationDashboardStats | null = null;
  loading = true;
  loadError: string | null = null;

  constructor(private readonly statsService: AdminStatsService) {}

  ngOnInit(): void {
    this.statsService.loadDashboardStats().subscribe({
      next: (s) => {
        this.stats = s;
        this.loading = false;
      },
      error: () => {
        this.loadError = 'Impossible de charger les statistiques.';
        this.loading = false;
      },
    });
  }
}

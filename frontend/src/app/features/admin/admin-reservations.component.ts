import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Reservation } from '../../core/models/reservation.model';
import { TicketEvent } from '../../core/models/event.model';
import {
  AdminStatsService,
  ReservationDashboardStats,
} from '../../core/services/admin-stats.service';
import { EventService } from '../../core/services/event.service';
import { ReservationService } from '../../core/services/reservation.service';

interface ReservationRow extends Reservation {
  eventName: string;
  unitPrice: number;
  lineTotal: number;
}

@Component({
  selector: 'app-admin-reservations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-reservations.component.html',
  styleUrls: ['./admin-reservations.component.scss'],
})
export class AdminReservationsComponent implements OnInit {
  stats: ReservationDashboardStats | null = null;
  rows: ReservationRow[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private readonly statsService: AdminStatsService,
    private readonly reservationService: ReservationService,
    private readonly eventService: EventService
  ) {}

  ngOnInit(): void {
    forkJoin({
      stats: this.statsService.loadDashboardStats(),
      res: this.reservationService.getReservations(),
      evs: this.eventService.getEvents(),
    }).subscribe({
      next: ({ stats, res, evs }) => {
        this.stats = stats;
        this.rows = this.buildRows(res, evs);
        this.loading = false;
      },
      error: () => {
        this.error = 'Impossible de charger les réservations.';
        this.loading = false;
      },
    });
  }

  private buildRows(
    reservations: Reservation[],
    events: TicketEvent[]
  ): ReservationRow[] {
    const price = new Map<string, number>();
    const name = new Map<string, string>();
    for (const e of events) {
      const k = String(e.id);
      price.set(k, e.price);
      name.set(k, e.name);
    }
    return reservations
      .map((r) => {
        const k = String(r.eventId);
        const unitPrice = price.get(k) ?? 0;
        const qty = r.quantity ?? 0;
        return {
          ...r,
          eventName: name.get(k) ?? `Événement #${k}`,
          unitPrice,
          lineTotal: unitPrice * qty,
        };
      })
      .sort((a, b) => {
        const da = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const db = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return db - da;
      });
  }
}

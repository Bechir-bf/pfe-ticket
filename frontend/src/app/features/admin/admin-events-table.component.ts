import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketEvent } from '../../core/models/event.model';
import { AdminAuditService } from '../../core/services/admin-audit.service';
import { EventService } from '../../core/services/event.service';

@Component({
  selector: 'app-admin-events-table',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-events-table.component.html',
  styleUrls: ['./admin-events-table.component.scss'],
})
export class AdminEventsTableComponent implements OnInit {
  events: TicketEvent[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private readonly eventService: EventService,
    private readonly audit: AdminAuditService
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loading = true;
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.loading = false;
        this.error = null;
      },
      error: () => {
        this.loading = false;
        this.error = 'Chargement impossible.';
      },
    });
  }

  deleteEvent(ev: TicketEvent): void {
    const id = ev.id;
    if (id == null) return;
    if (!confirm(`Supprimer « ${ev.name} » ?`)) return;
    this.eventService.deleteEvent(id).subscribe({
      next: () => {
        this.audit
          .log('SUPPRESSION_EVENEMENT', 'event', String(id), ev.name)
          .subscribe();
        this.reload();
      },
      error: () => alert('Suppression échouée.'),
    });
  }
}

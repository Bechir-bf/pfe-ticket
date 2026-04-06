import { Injectable } from '@angular/core';
import { forkJoin, Observable, map } from 'rxjs';
import { TicketEvent } from '../models/event.model';
import { Reservation } from '../models/reservation.model';
import { EventService } from './event.service';
import { ReservationService } from './reservation.service';

export interface EventBookingStat {
  eventId: string | number;
  eventName: string;
  reservationsCount: number;
  ticketsSold: number;
  revenue: number;
}

export interface ReservationDashboardStats {
  totalReservations: number;
  totalTickets: number;
  totalRevenue: number;
  paidReservations: number;
  byEvent: EventBookingStat[];
}

@Injectable({ providedIn: 'root' })
export class AdminStatsService {
  constructor(
    private readonly events: EventService,
    private readonly reservations: ReservationService
  ) {}

  loadDashboardStats(): Observable<ReservationDashboardStats> {
    return forkJoin({
      evs: this.events.getEvents(),
      res: this.reservations.getReservations(),
    }).pipe(map(({ evs, res }) => this.compute(evs, res)));
  }

  private compute(
    events: TicketEvent[],
    reservations: Reservation[]
  ): ReservationDashboardStats {
    const priceByEventId = new Map<string, number>();
    const nameByEventId = new Map<string, string>();

    for (const e of events) {
      const key = String(e.id);
      priceByEventId.set(key, e.price);
      nameByEventId.set(key, e.name);
    }

    let totalTickets = 0;
    let totalRevenue = 0;
    let paidReservations = 0;

    const agg = new Map<
      string,
      { count: number; tickets: number; revenue: number }
    >();

    for (const r of reservations) {
      const eid = String(r.eventId);
      const price = priceByEventId.get(eid) ?? 0;
      const qty = r.quantity ?? 0;
      const line = qty * price;
      totalTickets += qty;
      totalRevenue += line;
      if (r.paymentStatus === 'paid') paidReservations += 1;

      const cur = agg.get(eid) ?? { count: 0, tickets: 0, revenue: 0 };
      cur.count += 1;
      cur.tickets += qty;
      cur.revenue += line;
      agg.set(eid, cur);
    }

    const byEvent: EventBookingStat[] = [];
    for (const [eventId, v] of agg) {
      byEvent.push({
        eventId,
        eventName: nameByEventId.get(eventId) ?? `Événement #${eventId}`,
        reservationsCount: v.count,
        ticketsSold: v.tickets,
        revenue: v.revenue,
      });
    }
    byEvent.sort((a, b) => b.revenue - a.revenue);

    return {
      totalReservations: reservations.length,
      totalTickets,
      totalRevenue,
      paidReservations,
      byEvent,
    };
  }
}

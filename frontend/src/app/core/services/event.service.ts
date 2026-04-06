import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, switchMap, throwError } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { TicketEvent } from '../models/event.model';

interface DbJsonShape {
  events: TicketEvent[];
}

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private readonly apiUrl = API_BASE_URL;
  /** Dernier chargement liste : true si lecture depuis /db.json (API éteinte). */
  private eventsFromStaticFile = false;

  constructor(private http: HttpClient) {}

  /** À appeler après un getEvents() réussi pour savoir si repliée statique utilisée. */
  eventsWereLoadedFromStaticFile(): boolean {
    return this.eventsFromStaticFile;
  }

  private loadEventsFromStaticDb(): Observable<TicketEvent[]> {
    return this.http.get<DbJsonShape>('/db.json').pipe(map((db) => db.events ?? []));
  }

  getEvents(): Observable<TicketEvent[]> {
    this.eventsFromStaticFile = false;
    return this.http.get<TicketEvent[]>(`${this.apiUrl}/events`).pipe(
      catchError(() => {
        this.eventsFromStaticFile = true;
        return this.loadEventsFromStaticDb();
      })
    );
  }

  getEventById(id: number | string): Observable<TicketEvent> {
    return this.http.get<TicketEvent>(`${this.apiUrl}/events/${id}`).pipe(
      catchError(() =>
        this.loadEventsFromStaticDb().pipe(
          switchMap((events) => {
            const ev = events.find((e) => e.id != null && String(e.id) === String(id));
            return ev ? of(ev) : throwError(() => new Error('EVENT_NOT_FOUND'));
          })
        )
      )
    );
  }

  createEvent(event: TicketEvent): Observable<TicketEvent> {
    return this.http.post<TicketEvent>(`${this.apiUrl}/events`, event);
  }

  updateEvent(id: number | string, event: TicketEvent): Observable<TicketEvent> {
    return this.http.put<TicketEvent>(`${this.apiUrl}/events/${id}`, event);
  }

  deleteEvent(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/events/${id}`);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TicketEvent } from '../models/event.model';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getEvents(): Observable<TicketEvent[]> {
    return this.http.get<TicketEvent[]>(`${this.apiUrl}/events`);
  }

  getEventById(id: number): Observable<TicketEvent> {
    return this.http.get<TicketEvent>(`${this.apiUrl}/events/${id}`);
  }

  createEvent(event: TicketEvent): Observable<TicketEvent> {
    return this.http.post<TicketEvent>(`${this.apiUrl}/events`, event);
  }

  updateEvent(id: number, event: TicketEvent): Observable<TicketEvent> {
    return this.http.put<TicketEvent>(`${this.apiUrl}/events/${id}`, event);
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/events/${id}`);
  }
}

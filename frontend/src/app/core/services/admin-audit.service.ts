import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_BASE_URL } from '../config/api.config';
import { AdminActivity } from '../models/admin-activity.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AdminAuditService {
  private readonly apiUrl = API_BASE_URL;

  constructor(
    private readonly http: HttpClient,
    private readonly auth: AuthService
  ) {}

  log(
    action: string,
    targetType: string,
    targetId?: string,
    details?: string
  ): Observable<AdminActivity | null> {
    const u = this.auth.getCurrentUser();
    if (!u) return of(null);

    const entry: Omit<AdminActivity, 'id'> = {
      adminId: u.userId ?? u.email,
      adminEmail: u.email ?? '',
      adminName: u.name ?? '',
      action,
      targetType,
      targetId: targetId ?? '',
      details: details ?? '',
      createdAt: new Date().toISOString(),
    };

    return this.http.post<AdminActivity>(`${this.apiUrl}/adminActivities`, entry).pipe(
      catchError((err) => {
        console.warn('Journal admin : enregistrement ignoré', err);
        return of(null);
      })
    );
  }

  getActivities(): Observable<AdminActivity[]> {
    return this.http.get<AdminActivity[]>(`${this.apiUrl}/adminActivities`);
  }
}

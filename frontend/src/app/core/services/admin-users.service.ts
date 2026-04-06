import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { AppUser, UserRole } from '../models/app-user.model';

@Injectable({ providedIn: 'root' })
export class AdminUsersService {
  private readonly apiUrl = API_BASE_URL;

  constructor(private readonly http: HttpClient) {}

  getAllUsers(): Observable<AppUser[]> {
    return this.http.get<AppUser[]>(`${this.apiUrl}/users`);
  }

  /** Comptes avec rôle admin ou super_admin */
  getAdministrators(): Observable<AppUser[]> {
    return this.getAllUsers().pipe(
      map((users) =>
        users.filter((u) => u.role === 'admin' || u.role === 'super_admin')
      )
    );
  }

  getUserById(id: string | number): Observable<AppUser> {
    return this.http.get<AppUser>(`${this.apiUrl}/users/${id}`);
  }

  createUser(user: Omit<AppUser, 'id'>): Observable<AppUser> {
    return this.http.post<AppUser>(`${this.apiUrl}/users`, user);
  }

  updateUser(id: string | number, user: Partial<AppUser>): Observable<AppUser> {
    return this.http.put<AppUser>(`${this.apiUrl}/users/${id}`, user);
  }

  deleteUser(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`);
  }

  countSuperAdmins(users: AppUser[]): number {
    return users.filter((u) => u.role === 'super_admin').length;
  }

  isStaffRole(role?: UserRole): boolean {
    return role === 'admin' || role === 'super_admin';
  }
}

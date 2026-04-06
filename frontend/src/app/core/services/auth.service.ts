import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { UserRole } from '../models/app-user.model';

export interface AuthTokenPayload {
  userId: string | number;
  email: string;
  name: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = API_BASE_URL;
  private tokenKey = 'auth_token';

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http
      .get<any[]>(`${this.apiUrl}/users?email=${encodeURIComponent(credentials.email)}`)
      .pipe(
        tap((users) => {
          if (users.length > 0 && users[0].password === credentials.password) {
            const u = users[0];
            const role: UserRole = u.role ?? 'client';
            const fakeToken = btoa(
              JSON.stringify({
                userId: u.id,
                email: u.email,
                name: u.name,
                role,
              } satisfies AuthTokenPayload)
            );
            localStorage.setItem(this.tokenKey, fakeToken);
            return u;
          } else {
            throw new Error('Email ou mot de passe incorrect');
          }
        })
      );
  }

  register(data: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/users`, {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role ?? 'client',
    });
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): AuthTokenPayload | null {
    const token = this.getToken();
    if (token) {
      try {
        return JSON.parse(atob(token)) as AuthTokenPayload;
      } catch {
        return null;
      }
    }
    return null;
  }

  hasRole(role: UserRole): boolean {
    const r = this.getCurrentUser()?.role ?? 'client';
    return r === role;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const r = this.getCurrentUser()?.role ?? 'client';
    return roles.includes(r);
  }
}

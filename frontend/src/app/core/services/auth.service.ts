import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000';
  private tokenKey = 'auth_token';

  constructor(private http: HttpClient) {}
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http
      .get<any[]>(`${this.apiUrl}/users?email=${credentials.email}`)
      .pipe(
        tap((users) => {
          if (users.length > 0 && users[0].password === credentials.password) {
            // Simuler un token pour json-server
            const fakeToken = btoa(
              JSON.stringify({
                userId: users[0].id,
                email: users[0].email,
                name: users[0].name,
              })
            );
            localStorage.setItem(this.tokenKey, fakeToken);
            return users[0];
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
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/users`, data);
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

  getCurrentUser(): any {
    const token = this.getToken();
    if (token) {
      try {
        return JSON.parse(atob(token));
      } catch {
        return null;
      }
    }
    return null;
  }
}

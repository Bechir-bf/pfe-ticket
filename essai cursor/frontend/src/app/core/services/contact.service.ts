import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private apiUrl = 'http://localhost:3000';

  constructor(private readonly http: HttpClient) {}

  sendMessage(payload: ContactMessagePayload): Observable<any> {
    const body = { ...payload, createdAt: new Date().toISOString() };
    return this.http.post(`${this.apiUrl}/messages`, body);
  }
}

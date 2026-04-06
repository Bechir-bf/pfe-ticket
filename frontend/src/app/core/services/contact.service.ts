import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';

export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly apiUrl = API_BASE_URL;

  constructor(private readonly http: HttpClient) {}

  sendMessage(payload: ContactMessagePayload): Observable<any> {
    const body = { ...payload, createdAt: new Date().toISOString() };
    return this.http.post(`${this.apiUrl}/messages`, body);
  }
}

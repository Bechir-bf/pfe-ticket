import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TicketEvent } from '../models/event.model';

export interface RegisterForm {
  username: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class MockService {
  //constructor() { }

  private readonly EVENTS: TicketEvent[] = [
    {
      id: 1,
      name: 'Concert coldplay',
      category: 'Concert',
      location: 'Stade elmanzah',
      date: '10-08-2025',
      price: 75,
      imageUrl:
        'https://www.google.com/url?sa=i&url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FColdplay_discography&psig=AOvVaw2dtdCuQLAHS8itB8rE6ibh&ust=1753820437232000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNjJg-iw4I4DFQAAAAAdAAAAABAE',
      description: 'Un concert exceptionnel avec effets visules incroyables.',
    },
    {
      id: 2,
      name: 'Festival de carthage',
      category: 'Festival',
      location: 'Théatre de carthage',
      date: '01-09-2025',
      price: 35,
      imageUrl:
        'https://www.google.com/url?sa=i&url=https%3A%2F%2Fcarthagemagazine.com%2Finternational-festival-of-carthage%2F&psig=AOvVaw0r_iqcLvXaTf_RxalfVT3y&ust=1753820632182000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMCPgsOx4I4DFQAAAAAdAAAAABAE',
      description: 'Soirées musicales magiques dans un lieu mythique',
    },
  ];

  getAllEvents(): Observable<TicketEvent[]> {
    return of(this.EVENTS);
  }

  getEvent(id: number): Observable<TicketEvent | undefined> {
    const found = this.EVENTS.find((e) => e.id === id);
    return of(found);
  }

  registerUser(form: {
    username: string;
    email: string;
    password: string;
  }): Observable<{ success: Boolean; message: String }> {
    console.log('Mock register', form);
    return of({ success: true, message: 'Inscription simulée avec succès !' });
  }
}

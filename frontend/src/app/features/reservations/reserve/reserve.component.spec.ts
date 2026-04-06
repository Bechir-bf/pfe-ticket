import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { EventService } from '../../../core/services/event.service';
import { PaymentSimulationService } from '../../../core/services/payment-simulation.service';
import { ReservationService } from '../../../core/services/reservation.service';
import { ReserveComponent } from './reserve.component';

describe('ReserveComponent', () => {
  let fixture: ComponentFixture<ReserveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReserveComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => '1' } },
          },
        },
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } },
        {
          provide: ReservationService,
          useValue: { addReservation: () => of({}) },
        },
        {
          provide: EventService,
          useValue: {
            getEventById: () =>
              of({
                id: 1,
                name: 'Concert',
                category: 'Musique',
                location: 'Paris',
                date: '2024-01-01T20:00:00',
                price: 25,
                description: 'Test',
              }),
          },
        },
        PaymentSimulationService,
        { provide: AuthService, useValue: { getCurrentUser: () => null } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReserveComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});

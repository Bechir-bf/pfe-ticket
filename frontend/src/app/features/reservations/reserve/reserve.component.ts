import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TicketEvent } from '../../../core/models/event.model';
import { Reservation } from '../../../core/models/reservation.model';
import { AuthService } from '../../../core/services/auth.service';
import { EventService } from '../../../core/services/event.service';
import { PaymentSimulationService } from '../../../core/services/payment-simulation.service';
import { ReservationService } from '../../../core/services/reservation.service';

type ReserveStep = 'details' | 'recap' | 'payment' | 'success';

@Component({
  selector: 'app-reserve',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './reserve.component.html',
  styleUrls: ['./reserve.component.scss'],
})
export class ReserveComponent implements OnInit {
  step: ReserveStep = 'details';
  event?: TicketEvent;
  loadError: string | null = null;
  loadingEvent = true;

  reservation: Reservation = {
    eventId: 0,
    fullName: '',
    email: '',
    quantity: 1,
  };

  cardHolder = '';
  cardNumber = '';
  expiry = '';
  cvv = '';

  processingPayment = false;
  paymentMessage: string | null = null;
  lastTransactionId: string | null = null;
  submitError: string | null = null;
  /** false si le POST réservation échoue après un paiement simulé accepté */
  reservationRecorded = true;

  private eventIdParam = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly reservationService: ReservationService,
    private readonly eventService: EventService,
    private readonly paymentSim: PaymentSimulationService,
    private readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.eventIdParam = this.route.snapshot.paramMap.get('id') ?? '';
    this.reservation.eventId = Number(this.eventIdParam) || 0;

    this.eventService.getEventById(this.eventIdParam).subscribe({
      next: (ev) => {
        this.event = ev;
        this.loadingEvent = false;
        this.loadError = null;
      },
      error: () => {
        this.loadingEvent = false;
        this.loadError = 'Événement introuvable ou API indisponible.';
      },
    });
  }

  get totalAmount(): number {
    if (!this.event?.price) return 0;
    return this.event.price * (this.reservation.quantity || 0);
  }

  get currencyLabel(): string {
    return 'DT';
  }

  goToRecap(): void {
    this.paymentMessage = null;
    this.step = 'recap';
  }

  goToPayment(): void {
    this.paymentMessage = null;
    this.step = 'payment';
  }

  backToDetails(): void {
    this.step = 'details';
  }

  backToRecap(): void {
    this.step = 'recap';
  }

  confirmPayment(): void {
    if (!this.event) return;

    this.processingPayment = true;
    this.paymentMessage = null;
    this.submitError = null;

    this.paymentSim
      .processPayment({
        cardHolder: this.cardHolder,
        cardNumber: this.cardNumber,
        expiry: this.expiry,
        cvv: this.cvv,
        amount: this.totalAmount,
        currencyLabel: this.currencyLabel,
      })
      .subscribe({
        next: (result) => {
          this.processingPayment = false;
          if (!result.success) {
            this.paymentMessage = result.message;
            return;
          }

          const user = this.authService.getCurrentUser();
          const payload: Reservation = {
            ...this.reservation,
            createdAt: new Date().toISOString(),
            paymentStatus: 'paid',
            paymentReference: result.transactionId,
          };
          if (user?.userId != null) {
            const uid = Number(user.userId);
            if (!Number.isNaN(uid)) payload.userId = uid;
          }

          this.reservationService.addReservation(payload).subscribe({
            next: () => {
              this.lastTransactionId = result.transactionId;
              this.paymentMessage = result.message;
              this.reservationRecorded = true;
              this.submitError = null;
              this.step = 'success';
            },
            error: () => {
              this.lastTransactionId = result.transactionId;
              this.paymentMessage = result.message;
              this.reservationRecorded = false;
              this.submitError =
                'Le paiement simulé a réussi, mais l’enregistrement de la réservation a échoué. Vérifiez que json-server tourne.';
              this.step = 'success';
            },
          });
        },
        error: () => {
          this.processingPayment = false;
          this.paymentMessage = 'Erreur inattendue lors de la simulation.';
        },
      });
  }

  finish(): void {
    this.router.navigate(['/']);
  }

  goToEvent(): void {
    this.router.navigate(['/event', this.eventIdParam]);
  }
}

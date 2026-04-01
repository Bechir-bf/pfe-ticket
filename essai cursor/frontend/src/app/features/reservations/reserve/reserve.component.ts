import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Reservation } from '../../../core/models/reservation.model';
import { ReservationService } from '../../../core/services/reservation.service';
@Component({
  selector: 'app-reserve',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './reserve.component.html',
  styleUrls: ['./reserve.component.scss'],
})
export class ReserveComponent {
  reservation: Reservation = {
    eventId: 0,
    fullName: '',
    email: '',
    quantity: 1,
  };

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly reservationService: ReservationService
  ) {
    this.reservation.eventId = +this.route.snapshot.paramMap.get('id')!;
  }

  //  Méthode appelée au submit
  submit(): void {
    this.reservationService.addReservation(this.reservation).subscribe(() => {
      // Afficher un message de succès
      alert('Réservation effectuée avec succès !');
      // Retour à l'accueil
      this.router.navigate(['/']);
    });
  }
}

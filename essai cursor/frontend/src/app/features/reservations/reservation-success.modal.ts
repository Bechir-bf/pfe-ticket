import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgbActiveModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';  
//NgbActiveModal permet de fermer la fenêtre depuis le composant

  // Fenêtre qui s'affiche quand la réservation est réussie
 
@Component({
  standalone: true,                           
  imports: [CommonModule, NgbModalModule],    // directives modal bootstrap (pour ngIf éventuels)
  template: `
    <div class="modal-header">
      <h5 class="modal-title">Réservation confirmée ✅</h5>
      <button type="button" class="btn-close"
              aria-label="Close"
              (click)="activeModal.close()"></button>
    </div>

    <div class="modal-body">
      <p>Votre réservation a bien été enregistrée.</p>
    </div>

    <div class="modal-footer">
      <button class="btn btn-primary" (click)="activeModal.close()">OK</button>
    </div>
  `
})
export class ReservationSuccessModal {
  constructor(public activeModal: NgbActiveModal) {}
}

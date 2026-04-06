import { Injectable } from '@angular/core';
import { Observable, timer } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PaymentSimInput {
  cardHolder: string;
  /** Chiffres uniquement ou groupes séparés par des espaces */
  cardNumber: string;
  /** Format MM/YY */
  expiry: string;
  cvv: string;
  amount: number;
  currencyLabel: string;
}

export interface PaymentSimResult {
  success: boolean;
  transactionId: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class PaymentSimulationService {
  /** Délai réseau fictif (ms) */
  private readonly latencyMs = 1800;

  /**
   * Simulation uniquement : aucun appel réel, aucune donnée bancaire n’est transmise au serveur.
   * Règles démo : carte se terminant par 0, CVV 000, ou numéro trop court → refus.
   */
  processPayment(input: PaymentSimInput): Observable<PaymentSimResult> {
    return timer(this.latencyMs).pipe(
      map(() => this.evaluate(input))
    );
  }

  private evaluate(input: PaymentSimInput): PaymentSimResult {
    const holder = input.cardHolder?.trim();
    if (!holder || holder.length < 3) {
      return {
        success: false,
        transactionId: '',
        message: 'Indiquez le nom figurant sur la carte.',
      };
    }

    const digits = input.cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) {
      return {
        success: false,
        transactionId: '',
        message: 'Numéro de carte invalide (simulation).',
      };
    }

    if (digits.endsWith('0')) {
      return {
        success: false,
        transactionId: '',
        message:
          'Paiement refusé (simulation : les cartes se terminant par 0 sont refusées pour la démo).',
      };
    }

    if (input.cvv !== '000' && !/^\d{3,4}$/.test(input.cvv)) {
      return {
        success: false,
        transactionId: '',
        message: 'Code de sécurité invalide.',
      };
    }

    if (input.cvv === '000') {
      return {
        success: false,
        transactionId: '',
        message: 'Paiement refusé (simulation : CVV 000 est toujours refusé).',
      };
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(input.expiry.trim())) {
      return {
        success: false,
        transactionId: '',
        message: 'Date d’expiration invalide (utilisez MM/YY).',
      };
    }

    const tx = `SIM-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 10)
      .toUpperCase()}`;

    return {
      success: true,
      transactionId: tx,
      message: `Paiement simulé de ${input.amount.toFixed(2)} ${input.currencyLabel} accepté.`,
    };
  }
}

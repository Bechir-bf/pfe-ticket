export interface Reservation {
  id?: number;
  eventId: number;
  fullName: string;
  email: string;
  quantity: number;
  userId?: number;
  createdAt?: string;
  /** Résultat du paiement simulé côté front (json-server) */
  paymentStatus?: 'paid' | 'failed';
  /** Référence fictive (ex. SIM-…) — jamais de vraies données carte */
  paymentReference?: string;
}

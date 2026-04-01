export interface Reservation {
  id?: number; //identifiant de la réservation
  eventId: number; //identifiant de l'événement réservé
  fullName: string; //nom complet saisi dans le formulaire
  email: string; //email de confirmation
  quantity: number; //nombre de places
  userId?: number; //identifiant de l'utilisateur
  createdAt?: string; //date de création de la réservation
}

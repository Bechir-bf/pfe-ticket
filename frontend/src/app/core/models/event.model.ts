export interface TicketEvent {
    /** json-server peut renvoyer des ids numériques ou chaînes selon db.json */
    id?: number | string;
    name: string;
    category: string;
    location: string;
    date: string;
    price: number;
    imageUrl?: string;
    description: string;

}
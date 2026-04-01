export interface TicketEvent {
    id?: number;
    name: string;
    category: string;
    location: string;
    date: string;
    price: number;
    imageUrl?: string;
    description: string;

}
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EventListComponent } from '../events/event-list/event-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, EventListComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

//   search = '';
//   categorieFilter = '';

//   events = [
//     {
//       id: 1,
//       titre: 'Concert Jazz',
//       categorie : 'Concert',
//       date: '08-10-2025',
//       heure: '20:00',
//       prix: 35,
//       description: 'Un concert unique avec les meilleurs artistes',
//       lieu: 'Théâtre Municipal',
//       image: 'https://via.placeholder.com/300*200',
//       typePlaces: ['Orchestre', 'Balcon', 'Loge']


//     },
//     {
//       id:2,
//       titre: 'Pièce de Théâtre',
//       catégorie:  'Théâtre',
//       date: '09-01-2025',
//       heure: '21:00',
//       prix: 25,
//       description: 'un véritable show de kamel Taouati',
//       lieu: 'Salle El Teatro',
//       image: 'https://via.placeholder.com/300*200',
//       typePlaces: ['chaise', 'Balcon']

//     },

//     {
//       id:3,
//       titre: 'Coupe Nationale -Finale',
//       catégorie:  'Sport',
//       date: '07-20-2025',
//       heure: '18:00',
//       prix: 25,
//       description: 'Match de football opposant les deux meilleures équipes.',
//       lieu: 'Stade Olympique de Radès',
//       image: 'https://via.placeholder.com/300*200',
//       typePlaces: ['Gradins', 'VIP', 'Virage']

//     },

//   ];
  
//   get filteredEvents() {
//     return this.events.filter(e =>
//     (!this.categorieFilter || e.categorie === this.categorieFilter) && 
//     (!this.search || e.titre.toLowerCase().includes(this.search.toLowerCase()))
//     );

//   }

}

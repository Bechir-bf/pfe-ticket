import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FilterBarComponent,
  FilterOptions,
} from '../../shared/filter-bar/filter-bar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { NewsletterFormComponent } from '../../shared/newsletter-form/newsletter-form.component';
import {
  Place,
  PlaceSelectorComponent,
} from '../../shared/place-selector/place-selector.component';
import {
  ShareData,
  SocialShareComponent,
} from '../../shared/social-share/social-share.component';

@Component({
  selector: 'app-components-demo',
  standalone: true,
  imports: [
    CommonModule,
    NewsletterFormComponent,
    FilterBarComponent,
    FooterComponent,
    PlaceSelectorComponent,
    SocialShareComponent,
  ],
  templateUrl: './components-demo.component.html',
  styleUrls: ['./components-demo.component.scss'],
})
export class ComponentsDemoComponent {
  // Données de démonstration pour les lieux
  demoPlaces: Place[] = [
    {
      id: 1,
      name: 'Théâtre Municipal',
      address: '123 Rue de la Culture',
      city: 'Tunis',
      capacity: 500,
      imageUrl:
        'https://images.unsplash.com/photo-1503095396549-807759245b35?w=400',
      description: 'Un théâtre historique au cœur de la ville',
    },
    {
      id: 2,
      name: 'Arena Sportive',
      address: '456 Avenue des Champions',
      city: 'Sousse',
      capacity: 2000,
      imageUrl:
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
      description: "Complexe sportif moderne pour tous types d'événements",
    },
    {
      id: 3,
      name: 'Centre Culturel',
      address: '789 Boulevard des Arts',
      city: 'Monastir',
      capacity: 300,
      imageUrl:
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400',
      description: 'Espace culturel polyvalent pour expositions et spectacles',
    },
  ];

  // Données de démonstration pour le partage social
  demoShareData: ShareData = {
    title: 'Événement Incroyable à Venir !',
    description:
      'Ne manquez pas cet événement exceptionnel qui va vous émerveiller !',
    url: 'https://example.com/event',
    imageUrl:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  };

  // Gestionnaires d'événements
  onNewsletterSubscribe(email: string): void {
    console.log('Newsletter subscription:', email);
    alert(`Merci de vous être inscrit avec l'email: ${email}`);
  }

  onFilterChanged(filters: FilterOptions): void {
    console.log('Filtres appliqués:', filters);

    // Simulation d'événements pour tester les filtres
    const mockEvents = [
      {
        id: 1,
        name: 'Concert Jazz',
        category: 'Musique',
        price: 35,
        date: '2024-02-15',
      },
      {
        id: 2,
        name: 'Théâtre Classique',
        category: 'Théâtre',
        price: 25,
        date: '2024-02-20',
      },
      {
        id: 3,
        name: 'Match de Football',
        category: 'Sport',
        price: 50,
        date: '2024-02-25',
      },
      {
        id: 4,
        name: 'Exposition Art',
        category: 'Art',
        price: 15,
        date: '2024-03-01',
      },
      {
        id: 5,
        name: 'Conférence Tech',
        category: 'Conférence',
        price: 0,
        date: '2024-03-05',
      },
    ];

    // Test des filtres avec le service
    const filterService = new (class {
      filterEvents(events: any[], filters: FilterOptions): any[] {
        return events.filter((event) => {
          const matchesSearch =
            !filters.search ||
            event.name.toLowerCase().includes(filters.search.toLowerCase());
          const matchesCategory =
            !filters.category ||
            filters.category === 'Tous' ||
            event.category === filters.category;
          const matchesPrice =
            !filters.priceRange ||
            this.matchesPrice(event.price, filters.priceRange);
          const matchesDate =
            !filters.dateRange ||
            this.matchesDate(event.date, filters.dateRange);

          return (
            matchesSearch && matchesCategory && matchesPrice && matchesDate
          );
        });
      }

      private matchesPrice(price: number, priceRange: string): boolean {
        switch (priceRange) {
          case 'Gratuit':
            return price === 0;
          case '0-25 DT':
            return price >= 0 && price <= 25;
          case '25-50 DT':
            return price > 25 && price <= 50;
          case '50-100 DT':
            return price > 50 && price <= 100;
          case '100+ DT':
            return price > 100;
          default:
            return true;
        }
      }

      private matchesDate(eventDate: string, dateRange: string): boolean {
        const today = new Date();
        const event = new Date(eventDate);

        switch (dateRange) {
          case "Aujourd'hui":
            return event.toDateString() === today.toDateString();
          case 'Cette semaine':
            const weekStart = new Date(today);
            weekStart.setDate(today.getDate() - today.getDay());
            const weekEnd = new Date(weekStart);
            weekEnd.setDate(weekStart.getDate() + 6);
            return event >= weekStart && event <= weekEnd;
          case 'Ce mois':
            return (
              event.getMonth() === today.getMonth() &&
              event.getFullYear() === today.getFullYear()
            );
          case 'Dans 3 mois':
            const threeMonths = new Date(today);
            threeMonths.setMonth(today.getMonth() + 3);
            return event <= threeMonths;
          default:
            return true;
        }
      }
    })();

    const filteredEvents = filterService.filterEvents(mockEvents, filters);

    alert(
      `Filtres appliqués: ${JSON.stringify(
        filters,
        null,
        2
      )}\n\nÉvénements trouvés: ${
        filteredEvents.length
      }\n\nRésultats:\n${filteredEvents
        .map((e) => `- ${e.name} (${e.category}, ${e.price}DT)`)
        .join('\n')}`
    );
  }

  onPlaceSelected(place: Place): void {
    console.log('Lieu sélectionné:', place);
    alert(`Lieu sélectionné: ${place.name} à ${place.city}`);
  }

  onShareClicked(event: { platform: string; data: ShareData }): void {
    console.log('Partage sur:', event.platform, event.data);
    alert(`Contenu partagé sur ${event.platform} !`);
  }

  onFooterNewsletterSubscribe(email: string): void {
    console.log('Footer newsletter subscription:', email);
    alert(`Inscription newsletter depuis le footer: ${email}`);
  }
}

import { Injectable } from '@angular/core';
import { FilterOptions } from '../../shared/filter-bar/filter-bar.component';
import { TicketEvent } from '../models/event.model';

@Injectable({
  providedIn: 'root',
})
export class FilterService {
  /**
   * Filtre une liste d'événements selon les critères donnés
   */
  filterEvents(events: TicketEvent[], filters: FilterOptions): TicketEvent[] {
    return events.filter((event) => {
      return (
        this.matchesSearch(event, filters.search) &&
        this.matchesCategory(event, filters.category) &&
        this.matchesPrice(event, filters.priceRange ?? '') &&
        this.matchesDate(event, filters.dateRange ?? '')
      );
    });
  }

  /**
   * Filtre par recherche textuelle
   */
  private matchesSearch(event: TicketEvent, search: string): boolean {
    if (!search || search.trim() === '') {
      return true;
    }

    const searchLower = search.toLowerCase();
    return (
      event.name.toLowerCase().includes(searchLower) ||
      event.description.toLowerCase().includes(searchLower) ||
      event.location.toLowerCase().includes(searchLower)
    );
  }

  /**
   * Filtre par catégorie
   */
  private matchesCategory(event: TicketEvent, category: string): boolean {
    if (!category || category === 'Tous' || category === '') {
      return true;
    }
    return event.category === category;
  }

  /**
   * Filtre par prix
   */
  private matchesPrice(event: TicketEvent, priceRange: string): boolean {
    if (!priceRange || priceRange === 'Tous les prix' || priceRange === '') {
      return true;
    }

    const eventPrice = event.price || 0;

    switch (priceRange) {
      case 'Gratuit':
        return eventPrice === 0;
      case '0-25 DT':
        return eventPrice >= 0 && eventPrice <= 25;
      case '25-50 DT':
        return eventPrice > 25 && eventPrice <= 50;
      case '50-100 DT':
        return eventPrice > 50 && eventPrice <= 100;
      case '100+ DT':
        return eventPrice > 100;
      default:
        return true;
    }
  }

  /**
   * Filtre par date
   */
  private matchesDate(event: TicketEvent, dateRange: string): boolean {
    if (!dateRange || dateRange === 'Toutes les dates' || dateRange === '') {
      return true;
    }

    const eventDate = new Date(event.date);
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    const endOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      23,
      59,
      59
    );

    switch (dateRange) {
      case "Aujourd'hui": {
        return eventDate >= startOfDay && eventDate <= endOfDay;
      }
      case 'Cette semaine': {
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59);
        return eventDate >= startOfWeek && eventDate <= endOfWeek;
      }
      case 'Ce mois': {
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const endOfMonth = new Date(
          today.getFullYear(),
          today.getMonth() + 1,
          0,
          23,
          59,
          59
        );
        return eventDate >= startOfMonth && eventDate <= endOfMonth;
      }
      case 'Dans 3 mois': {
        const startOfThreeMonths = new Date(today);
        const endOfThreeMonths = new Date(today);
        endOfThreeMonths.setMonth(today.getMonth() + 3);
        endOfThreeMonths.setHours(23, 59, 59);
        return eventDate >= startOfThreeMonths && eventDate <= endOfThreeMonths;
      }
      default: {
        return true;
      }
    }
  }

  /**
   * Méthode utilitaire pour obtenir les statistiques de filtrage
   */
  getFilterStats(
    events: TicketEvent[],
    filters: FilterOptions
  ): {
    total: number;
    filtered: number;
    searchResults: number;
    categoryResults: number;
    priceResults: number;
    dateResults: number;
  } {
    const total = events.length;
    const filtered = this.filterEvents(events, filters).length;

    const searchResults = events.filter((e) =>
      this.matchesSearch(e, filters.search)
    ).length;
    const categoryResults = events.filter((e) =>
      this.matchesCategory(e, filters.category)
    ).length;
    const priceResults = events.filter((e) =>
      this.matchesPrice(e, filters.priceRange ?? '')
    ).length;
    const dateResults = events.filter((e) =>
      this.matchesDate(e, filters.dateRange ?? '')
    ).length;

    return {
      total,
      filtered,
      searchResults,
      categoryResults,
      priceResults,
      dateResults,
    };
  }

  /**
   * Méthode pour obtenir les catégories disponibles à partir des événements
   */
  getAvailableCategories(events: TicketEvent[]): string[] {
    const categories = new Set(events.map((event) => event.category));
    return [
      'Tous',
      ...Array.from(categories).sort((a, b) => a.localeCompare(b)),
    ];
  }

  /**
   * Méthode pour obtenir les gammes de prix disponibles
   */
  getAvailablePriceRanges(events: TicketEvent[]): string[] {
    const prices = events.map((event) => event.price || 0);
    const ranges = ['Tous les prix', 'Gratuit'];

    if (prices.some((p) => p > 0 && p <= 25)) ranges.push('0-25 DT');
    if (prices.some((p) => p > 25 && p <= 50)) ranges.push('25-50 DT');
    if (prices.some((p) => p > 50 && p <= 100)) ranges.push('50-100 DT');
    if (prices.some((p) => p > 100)) ranges.push('100+ DT');

    return ranges;
  }
}

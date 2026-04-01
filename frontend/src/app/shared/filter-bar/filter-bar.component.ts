import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

export interface FilterOptions {
  search: string;
  category: string;
  priceRange?: string;
  dateRange?: string;
}

export interface PriceRange {
  min: number;
  max: number | null; // null pour "100+ DT"
}

export interface DateRange {
  start: Date;
  end: Date;
}

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-bar.component.html',
  styleUrls: ['./filter-bar.component.scss'],
})
export class FilterBarComponent implements OnInit, OnDestroy {
  // Inputs pour initialiser les valeurs si besoin depuis un parent
  @Input() initialSearch: string = '';
  @Input() initialCategory: string = '';
  @Input() initialPriceRange: string = '';
  @Input() initialDateRange: string = '';

  // Output pour émettre les filtres modifiés
  @Output() filterChanged = new EventEmitter<FilterOptions>();

  searchText: string = '';
  category: string = '';
  priceRange: string = '';
  dateRange: string = '';

  categories = [
    'Tous',
    'Musique',
    'Théâtre',
    'Sport',
    'Art',
    'Conférence',
    'Cinéma',
    'Danse',
  ];

  priceRanges = [
    'Tous les prix',
    'Gratuit',
    '0-25 DT',
    '25-50 DT',
    '50-100 DT',
    '100+ DT',
  ];

  dateRanges = [
    'Toutes les dates',
    "Aujourd'hui",
    'Cette semaine',
    'Ce mois',
    'Dans 3 mois',
  ];
  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Émettre les filtres par défaut
    this.searchText = this.initialSearch ?? '';
    this.category = this.initialCategory ?? '';
    this.priceRange = this.initialPriceRange ?? '';
    this.dateRange = this.initialDateRange ?? '';

    // debounce pour la recherche
    this.search$
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((search) => {
        this.searchText = search;
        this.applyFilter();
      });

    //émettre le filtre initial une fois au démarrage
    setTimeout(() => {
      this.applyFilter();
    }, 0);
  }

  onSearchInput(value: string): void {
    this.searchText = value;
    this.search$.next(value);
  }

  applyFilter(): void {
    this.filterChanged.emit({
      search: (this.searchText || '').trim(),
      category: this.category || '',
      priceRange: this.priceRange || '',
      dateRange: this.dateRange || '',
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.category = '';
    this.priceRange = '';
    this.dateRange = '';
    this.applyFilter();
  }

  trackByIndex(index: number): number {
    return index;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.search$.complete();
  }

  // Méthodes utilitaires pour convertir les filtres
  getPriceRangeFromString(priceString: string): PriceRange | null {
    if (!priceString || priceString === 'Tous les prix') {
      return null;
    }

    switch (priceString) {
      case 'Gratuit':
        return { min: 0, max: 0 };
      case '0-25 DT':
        return { min: 0, max: 25 };
      case '25-50 DT':
        return { min: 25, max: 50 };
      case '50-100 DT':
        return { min: 50, max: 100 };
      case '100+ DT':
        return { min: 100, max: null };
      default:
        return null;
    }
  }

  getDateRangeFromString(dateString: string): DateRange | null {
    if (!dateString || dateString === 'Toutes les dates') {
      return null;
    }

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

    switch (dateString) {
      case "Aujourd'hui": {
        return { start: startOfDay, end: endOfDay };
      }
      case 'Cette semaine': {
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59);
        return { start: startOfWeek, end: endOfWeek };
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
        return { start: startOfMonth, end: endOfMonth };
      }
      case 'Dans 3 mois': {
        const startOfThreeMonths = new Date(today);
        const endOfThreeMonths = new Date(today);
        endOfThreeMonths.setMonth(today.getMonth() + 3);
        endOfThreeMonths.setHours(23, 59, 59);
        return { start: startOfThreeMonths, end: endOfThreeMonths };
      }
      default: {
        return null;
      }
    }
  }

  // Méthode pour obtenir les filtres avec les objets convertis
  getFilterOptionsWithObjects(): FilterOptions & {
    priceRangeObj?: PriceRange | null;
    dateRangeObj?: DateRange | null;
  } {
    return {
      search: (this.searchText || '').trim(),
      category: this.category || '',
      priceRange: this.priceRange || '',
      dateRange: this.dateRange || '',
      priceRangeObj: this.getPriceRangeFromString(this.priceRange),
      dateRangeObj: this.getDateRangeFromString(this.dateRange),
    };
  }
}

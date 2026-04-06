import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TicketEvent } from '../../../core/models/event.model';
import { AdminAuditService } from '../../../core/services/admin-audit.service';
import { AuthService } from '../../../core/services/auth.service';
import { EventService } from '../../../core/services/event.service';
import { FilterService } from '../../../core/services/filter.service';
import {
  FilterBarComponent,
  FilterOptions,
} from '../../../shared/filter-bar/filter-bar.component';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FilterBarComponent],
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss'],
})
export class EventListComponent implements OnInit {
  @ViewChild('track', { static: false }) trackRef?: ElementRef<HTMLDivElement>;

  events: TicketEvent[] = [];
  filteredEvents: TicketEvent[] = [];
  loading = true;
  loadError: string | null = null;
  /** true si la liste vient de /db.json (json-server arrêté). */
  usingStaticEvents = false;
  currentFilters: FilterOptions = {
    search: '',
    category: '',
    priceRange: '',
    dateRange: '',
  };
  filterStats = {
    total: 0,
    filtered: 0,
    searchResults: 0,
    categoryResults: 0,
    priceResults: 0,
    dateResults: 0,
  };

  // Carrousel state
  paused = false;
  speed: 'slow' | 'normal' | 'fast' = 'normal';
  ratio: '16-9' | '4-3' | '1-1' = '16-9';

  // Pagination (basée sur le nombre de cartes visibles approximatif)
  activeIndex = 0;
  pages: number[] = [];
  get pageCount(): number {
    return this.pages.length;
  }

  constructor(
    private readonly eventService: EventService,
    private readonly filterService: FilterService,
    readonly auth: AuthService,
    private readonly audit: AdminAuditService
  ) {}

  ngOnInit(): void {
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.loading = false;
        this.loadError = null;
        this.usingStaticEvents = this.eventService.eventsWereLoadedFromStaticFile();
        this.events = data;
        this.filteredEvents = data;
        this.updateFilterStats();
        this.recomputePagination();
      },
      error: (err) => {
        this.loading = false;
        this.usingStaticEvents = false;
        this.loadError =
          "Impossible de charger les événements (API et fichier db.json). Vérifiez le dossier frontend, puis lancez : npm start (recommandé) ou npm run serve:only avec npm run backend dans un autre terminal.";
        console.error('Erreur lors du chargement des événements', err);
      },
    });
  }

  ngAfterViewInit(): void {
    // recalcul à l’affichage
    setTimeout(() => this.recomputePagination());
  }

  // Bindings de classes
  get speedClass(): string {
    return `speed-${this.speed}`;
  }
  get ratioClass(): string {
    return `ratio-${this.ratio}`;
  }

  togglePause(): void {
    this.paused = !this.paused;
  }
  setSpeed(val: 'slow' | 'normal' | 'fast'): void {
    this.speed = val;
  }
  setRatio(val: '16-9' | '4-3' | '1-1'): void {
    this.ratio = val;
    this.recomputePagination();
  }

  scrollPrev(): void {
    const el = this.trackRef?.nativeElement;
    if (!el) return;
    el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' });
    this.snapActiveIndex(-1);
  }

  scrollNext(): void {
    const el = this.trackRef?.nativeElement;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth, behavior: 'smooth' });
    this.snapActiveIndex(1);
  }

  goTo(index: number): void {
    const el = this.trackRef?.nativeElement;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(
      `.event-card[data-idx="${index}"]`
    );
    if (!card) return;
    const cardRect = card.getBoundingClientRect();
    const trackRect = el.getBoundingClientRect();
    const delta = cardRect.left - trackRect.left;
    el.scrollBy({ left: delta, behavior: 'smooth' });
    this.activeIndex = index;
  }

  private snapActiveIndex(step: number): void {
    const newIndex = this.activeIndex + step;
    const maxIndex = Math.max(0, this.filteredEvents.length - 1);
    this.activeIndex = Math.min(Math.max(newIndex, 0), maxIndex);
  }

  private recomputePagination(): void {
    const visibleApprox = this.approxVisibleCards();
    const total = this.filteredEvents.length;
    const pageCount = visibleApprox > 0 ? Math.ceil(total / visibleApprox) : 0;
    this.pages = Array.from({ length: pageCount }, (_, i) => i);
    this.activeIndex = 0;
  }

  private approxVisibleCards(): number {
    const el = this.trackRef?.nativeElement;
    if (!el) return 3;
    // largeur moyenne d’une carte ≈ clamp(240, 28vw, 320) => on prend une estimation
    const trackWidth = el.clientWidth;
    const avgCardWidth = Math.max(240, Math.min(window.innerWidth * 0.28, 320));
    return Math.max(1, Math.round(trackWidth / avgCardWidth));
  }

  onFilter(filters: FilterOptions): void {
    this.currentFilters = filters;
    this.filteredEvents = this.filterService.filterEvents(this.events, filters);
    this.updateFilterStats();
    this.recomputePagination();
  }

  private updateFilterStats(): void {
    this.filterStats = this.filterService.getFilterStats(
      this.events,
      this.currentFilters
    );
  }

  getAvailableCategories(): string[] {
    return this.filterService.getAvailableCategories(this.events);
  }
  getAvailablePriceRanges(): string[] {
    return this.filterService.getAvailablePriceRanges(this.events);
  }

  deleteEvent(id: number | string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      this.eventService.deleteEvent(id).subscribe({
        next: () => {
          if (this.auth.hasAnyRole(['admin', 'super_admin'])) {
            this.audit
              .log('SUPPRESSION_EVENEMENT', 'event', String(id), '')
              .subscribe();
          }
          this.events = this.events.filter((e) => String(e.id) !== String(id));
          this.filteredEvents = this.filteredEvents.filter(
            (e) => String(e.id) !== String(id)
          );
          this.recomputePagination();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression', err);
          alert("Erreur lors de la suppression de l'événement");
        },
      });
    }
  }
}

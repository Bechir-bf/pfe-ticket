import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Place {
  id: number;
  name: string;
  address: string;
  city: string;
  capacity: number;
  imageUrl?: string;
  description?: string;
}

@Component({
  selector: 'app-place-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './place-selector.component.html',
  styleUrls: ['./place-selector.component.scss'],
})
export class PlaceSelectorComponent {
  @Input() selectedPlaceId: number | null = null;
  @Input() places: Place[] = [];
  @Input() showMap: boolean = false;
  @Input() placeholder: string = 'Sélectionner un lieu';

  @Output() placeSelected = new EventEmitter<Place>();
  @Output() placeChanged = new EventEmitter<Place>();

  searchText: string = '';
  selectedCategory: string = '';

  get filteredPlaces(): Place[] {
    let filtered = this.places;

    if (this.searchText) {
      filtered = filtered.filter(
        (place) =>
          place.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
          place.city.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    if (this.selectedCategory) {
      filtered = filtered.filter(
        (place) => place.city === this.selectedCategory
      );
    }

    return filtered;
  }

  get cities(): string[] {
    return [...new Set(this.places.map((place) => place.city))];
  }

  onPlaceSelect(place: Place): void {
    this.selectedPlaceId = place.id;
    this.placeSelected.emit(place);
    this.placeChanged.emit(place);
  }

  clearSelection(): void {
    this.selectedPlaceId = null;
    this.searchText = '';
    this.selectedCategory = '';
    this.placeSelected.emit();
    this.placeChanged.emit();
  }

  getSelectedPlace(): Place | undefined {
    return this.places.find((place) => place.id === this.selectedPlaceId);
  }
}

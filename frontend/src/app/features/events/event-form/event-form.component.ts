import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketEvent } from '../../../core/models/event.model';
import { AdminAuditService } from '../../../core/services/admin-audit.service';
import { EventService } from '../../../core/services/event.service';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.scss'],
})
export class EventFormComponent implements OnInit {
  eventForm: FormGroup;
  isEditMode = false;
  eventId: string | number | null = null;
  adminZone = false;
  categories = [
    'Musique',
    'Théâtre',
    'Sport',
    'Art',
    'Conférence',
    'Cinéma',
    'Danse',
  ];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    public router: Router,
    private route: ActivatedRoute,
    private readonly audit: AdminAuditService
  ) {
    this.eventForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      location: ['', Validators.required],
      date: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      imageUrl: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit(): void {
    this.adminZone = !!this.route.snapshot.data['adminZone'];
    this.route.data.subscribe((d) => {
      this.adminZone = !!d['adminZone'];
    });

    this.route.params.subscribe((params) => {
      const pid = params['id'];
      if (pid) {
        this.isEditMode = true;
        this.eventId = pid;
        this.loadEvent(pid);
      }
    });
  }

  loadEvent(id: string | number): void {
    this.eventService.getEventById(id).subscribe({
      next: (event) => {
        this.eventForm.patchValue({
          name: event.name,
          category: event.category,
          location: event.location,
          date: this.formatDateForInput(event.date),
          price: event.price,
          imageUrl: event.imageUrl,
          description: event.description,
        });
      },
      error: (err) => {
        console.error("Erreur lors du chargement de l'événement", err);
      },
    });
  }

  formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    return date.toISOString().slice(0, 16);
  }

  private afterSaveNavigate(): void {
    if (this.adminZone) {
      this.router.navigate(['/admin/events']);
    } else {
      this.router.navigate(['/events']);
    }
  }

  cancel(): void {
    this.afterSaveNavigate();
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const eventData: TicketEvent = this.eventForm.value;

      if (this.isEditMode && this.eventId != null) {
        this.eventService.updateEvent(this.eventId, eventData).subscribe({
          next: () => {
            this.audit
              .log(
                'MODIFICATION_EVENEMENT',
                'event',
                String(this.eventId),
                eventData.name
              )
              .subscribe();
            this.afterSaveNavigate();
          },
          error: (err) => {
            console.error('Erreur lors de la modification', err);
          },
        });
      } else {
        this.eventService.createEvent(eventData).subscribe({
          next: () => {
            this.audit
              .log('CREATION_EVENEMENT', 'event', '', eventData.name)
              .subscribe();
            this.afterSaveNavigate();
          },
          error: (err) => {
            console.error('Erreur lors de la création', err);
          },
        });
      }
    }
  }

  getErrorMessage(fieldName: string): string {
    const field = this.eventForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} est requis`;
      if (field.errors['minlength'])
        return `${fieldName} doit contenir au moins ${field.errors['minlength'].requiredLength} caractères`;
      if (field.errors['min'])
        return `${fieldName} doit être supérieur à ${field.errors['min'].min}`;
    }
    return '';
  }
}

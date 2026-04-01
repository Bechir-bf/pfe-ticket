import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import {
  Notification,
  NotificationComponent,
} from '../../shared/notification/notification.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NotificationComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  notification: Notification | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly contactService: ContactService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.showNotification(
        'error',
        'Veuillez corriger les erreurs du formulaire'
      );
      return;
    }

    this.isSubmitting = true;
    const { name, email, message } = this.contactForm.value;
    this.contactService.sendMessage({ name, email, message }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showNotification('success', 'Message envoyé avec succès !');
        this.contactForm.reset();
      },
      error: (err) => {
        console.error('Erreur envoi message', err);
        this.isSubmitting = false;
        this.showNotification('error', "Une erreur s'est produite. Réessayez.");
      },
    });
  }

  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (!field || !field.touched) return '';
    const errors = field.errors;
    if (errors) {
      if (errors['required']) return `${fieldName} est requis`;
      if (errors['email']) return "Format d'email invalide";
      if (errors['minlength'])
        return `${fieldName} doit contenir au moins ${errors['minlength'].requiredLength} caractères`;
    }
    return '';
  }

  showNotification(
    type: 'success' | 'error' | 'warning' | 'info',
    message: string
  ): void {
    this.notification = { type, message };
    setTimeout(() => (this.notification = null), 3000);
  }

  closeNotification(): void {
    this.notification = null;
  }
}

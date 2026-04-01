import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-newsletter-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './newsletter-form.component.html',
  styleUrls: ['./newsletter-form.component.scss'],
})
export class NewsletterFormComponent {
  newsletterForm: FormGroup;
  isSubmitting = false;
  isSubscribed = false;

  @Output() subscribeNewsletter = new EventEmitter<string>();

  constructor(private fb: FormBuilder) {
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {
    if (this.newsletterForm.valid) {
      this.isSubmitting = true;
      const email = this.newsletterForm.get('email')?.value;

      // Simuler l'envoi
      setTimeout(() => {
        this.isSubmitting = false;
        this.isSubscribed = true;
        this.subscribeNewsletter.emit(email);

        // Reset du formulaire
        this.newsletterForm.reset();

        // Réinitialiser l'état après 3 secondes
        setTimeout(() => {
          this.isSubscribed = false;
        }, 3000);
      }, 1000);
    }
  }

  getErrorMessage(): string {
    const emailField = this.newsletterForm.get('email');
    if (emailField?.errors) {
      if (emailField.errors['required']) return "L'email est requis";
      if (emailField.errors['email']) return "Format d'email invalide";
    }
    return '';
  }
}

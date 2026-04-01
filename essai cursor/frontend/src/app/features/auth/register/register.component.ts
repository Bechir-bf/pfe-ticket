import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import {
  Notification,
  NotificationComponent,
} from '../../../shared/notification/notification.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    NotificationComponent,
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  registerForm: FormGroup;
  isSubmitting = false;
  notification: Notification | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    this.registerForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(6),
            this.passwordComplexityValidator,
          ],
        ],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: this.passwordsMatchValidator }
    );
  }

  submit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.showNotification(
        'error',
        'Veuillez corriger les erreurs du formulaire'
      );
      return;
    }

    this.isSubmitting = true;
    const { name, email, password } = this.registerForm.value;
    this.authService.register({ name, email, password }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showNotification(
          'success',
          'Inscription réussie ! Redirection...'
        );
        setTimeout(() => this.router.navigate(['/auth/login']), 1500);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Erreur inscription', err);
        this.showNotification('error', "Échec de l'inscription. Réessayez.");
      },
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.registerForm.get(fieldName);
    if (!control || !control.touched) return '';
    if (control.errors) {
      if (control.errors['required']) return `${fieldName} est requis`;
      if (control.errors['email']) return "Format d'email invalide";
      if (control.errors['minlength'])
        return `${fieldName} doit contenir au moins ${control.errors['minlength'].requiredLength} caractères`;
      if (
        fieldName === 'confirmPassword' &&
        this.registerForm.errors?.['passwordMismatch']
      )
        return 'Les mots de passe ne correspondent pas';
      if (control.errors['passwordComplexity'])
        return 'Utilisez lettres maj/min, chiffres ou symboles';
    }
    return '';
  }

  // Simple strength estimator: 0-4
  get passwordStrengthScore(): number {
    const value: string = this.registerForm.get('password')?.value || '';
    let score = 0;
    if (value.length >= 6) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/\d/.test(value) || /[^A-Za-z0-9]/.test(value)) score++;
    return score;
  }

  get passwordStrengthLabel(): string {
    const s = this.passwordStrengthScore;
    return s <= 1
      ? 'Faible'
      : s === 2
      ? 'Moyenne'
      : s === 3
      ? 'Bonne'
      : 'Excellente';
  }

  passwordsMatchValidator(group: FormGroup) {
    const p = group.get('password')?.value;
    const c = group.get('confirmPassword')?.value;
    const mismatch = p && c && p !== c;
    return mismatch ? { passwordMismatch: true } : null;
  }

  passwordComplexityValidator(control: any) {
    const value: string = control.value || '';
    if (!value) return null;
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumberOrSymbol = /\d/.test(value) || /[^A-Za-z0-9]/.test(value);
    return hasUpper && hasLower && hasNumberOrSymbol
      ? null
      : { passwordComplexity: true };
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

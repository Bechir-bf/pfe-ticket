import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    NotificationComponent,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  showPassword = false;
  notification: Notification | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    // Rediriger si déjà connecté
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const credentials = this.loginForm.value;

      this.authService.login(credentials).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.showNotification(
            'success',
            'Connexion réussie ! Redirection...'
          );
          // Redirection après connexion réussie
          setTimeout(() => {
            const u = this.authService.getCurrentUser();
            let target = '/';
            if (u?.role === 'super_admin') {
              target = '/super-admin/dashboard';
            } else if (u?.role === 'admin') {
              target = '/admin/dashboard';
            }
            this.router.navigate([target]);
          }, 1500);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = 'Email ou mot de passe incorrect';
          this.showNotification('error', 'Email ou mot de passe incorrect');
          console.error('Erreur de connexion:', error);
        },
      });
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  getErrorMessage(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} est requis`;
      if (field.errors['email']) return "Format d'email invalide";
      if (field.errors['minlength'])
        return `${fieldName} doit contenir au moins ${field.errors['minlength'].requiredLength} caractères`;
    }
    return '';
  }

  showNotification(
    type: 'success' | 'error' | 'warning' | 'info',
    message: string
  ): void {
    this.notification = { type, message };
    setTimeout(() => {
      this.notification = null;
    }, 3000);
  }

  closeNotification(): void {
    this.notification = null;
  }
}

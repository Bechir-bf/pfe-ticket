import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Reservation } from '../../../core/models/reservation.model';
import { AuthService } from '../../../core/services/auth.service';
import { ReservationService } from '../../../core/services/reservation.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  userReservations: Reservation[] = [];
  currentUser: any;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private reservationService: ReservationService,
    private router: Router
  ) {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      currentPassword: [''],
      newPassword: ['', [Validators.minLength(6)]],
      confirmPassword: [''],
    });
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadUserReservations();
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    // Ici vous pourriez charger les informations complètes de l'utilisateur
    // depuis l'API si nécessaire
  }

  loadUserReservations(): void {
    if (this.currentUser?.userId) {
      this.reservationService
        .getReservationsByUser(this.currentUser.userId)
        .subscribe({
          next: (reservations) => {
            this.userReservations = reservations;
          },
          error: (err) => {
            console.error('Erreur lors du chargement des réservations', err);
          },
        });
    }
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.isLoading = true;

      const formData = this.profileForm.value;

      // Vérifier si les mots de passe correspondent
      if (
        formData.newPassword &&
        formData.newPassword !== formData.confirmPassword
      ) {
        alert('Les mots de passe ne correspondent pas');
        this.isLoading = false;
        return;
      }

      // Ici vous pourriez appeler un service pour mettre à jour le profil
      // Pour l'instant, on simule la mise à jour
      setTimeout(() => {
        alert('Profil mis à jour avec succès !');
        this.isLoading = false;
        this.profileForm.patchValue({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      }, 1000);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.profileForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} est requis`;
      if (field.errors['email']) return 'Email invalide';
      if (field.errors['minlength'])
        return `${fieldName} doit contenir au moins ${field.errors['minlength'].requiredLength} caractères`;
    }
    return '';
  }
}

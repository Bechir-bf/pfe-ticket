import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppUser, UserRole } from '../../core/models/app-user.model';
import { AdminAuditService } from '../../core/services/admin-audit.service';
import { AdminUsersService } from '../../core/services/admin-users.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-super-admin-admins',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './super-admin-admins.component.html',
  styleUrls: ['./super-admin-admins.component.scss'],
})
export class SuperAdminAdminsComponent implements OnInit {
  staff: AppUser[] = [];
  allUsers: AppUser[] = [];
  loading = true;
  error: string | null = null;

  panel: 'none' | 'create' | 'edit' = 'none';
  formName = '';
  formEmail = '';
  formPassword = '';
  formRole: UserRole = 'admin';
  editingId: string | number | null = null;

  roles: UserRole[] = ['admin', 'super_admin'];

  constructor(
    private readonly usersApi: AdminUsersService,
    private readonly audit: AdminAuditService,
    readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loading = true;
    this.usersApi.getAllUsers().subscribe({
      next: (users) => {
        this.allUsers = users;
        this.staff = users.filter((u) =>
          this.usersApi.isStaffRole(u.role ?? 'client')
        );
        this.loading = false;
        this.error = null;
      },
      error: () => {
        this.error = 'Impossible de charger les utilisateurs.';
        this.loading = false;
      },
    });
  }

  openCreate(): void {
    this.panel = 'create';
    this.editingId = null;
    this.formName = '';
    this.formEmail = '';
    this.formPassword = '';
    this.formRole = 'admin';
  }

  openEdit(u: AppUser): void {
    if (u.id == null) return;
    this.panel = 'edit';
    this.editingId = u.id;
    this.formName = u.name;
    this.formEmail = u.email;
    this.formPassword = '';
    this.formRole = (u.role as UserRole) ?? 'admin';
  }

  cancel(): void {
    this.panel = 'none';
    this.editingId = null;
  }

  saveCreate(): void {
    if (!this.formName?.trim() || !this.formEmail?.trim() || !this.formPassword) {
      alert('Complétez nom, e-mail et mot de passe.');
      return;
    }
    const body: Omit<AppUser, 'id'> = {
      name: this.formName.trim(),
      email: this.formEmail.trim(),
      password: this.formPassword,
      role: this.formRole,
    };
    this.usersApi.createUser(body).subscribe({
      next: (created) => {
        this.audit
          .log(
            'CREATION_ADMIN',
            'user',
            String(created.id),
            `${created.email} (${created.role})`
          )
          .subscribe();
        this.cancel();
        this.reload();
      },
      error: () =>
        alert("Création impossible (e-mail déjà utilisé ou erreur réseau)."),
    });
  }

  saveEdit(): void {
    if (this.editingId == null) return;

    this.usersApi.getUserById(this.editingId).subscribe({
      next: (full) => {
        if (
          full.role === 'super_admin' &&
          this.formRole !== 'super_admin'
        ) {
          const otherSupers = this.allUsers.filter(
            (x) =>
              x.role === 'super_admin' &&
              String(x.id) !== String(this.editingId)
          );
          if (otherSupers.length === 0) {
            alert(
              'Impossible de retirer le dernier super-administrateur du système.'
            );
            return;
          }
        }

        const payload: AppUser = {
          id: full.id,
          name: this.formName.trim(),
          email: this.formEmail.trim(),
          role: this.formRole,
          password: this.formPassword.trim()
            ? this.formPassword
            : full.password ?? '',
        };

        this.usersApi.updateUser(this.editingId!, payload).subscribe({
          next: () => {
            this.audit
              .log(
                'MODIFICATION_ADMIN',
                'user',
                String(this.editingId),
                payload.email
              )
              .subscribe();
            this.cancel();
            this.reload();
          },
          error: () => alert('Mise à jour impossible.'),
        });
      },
      error: () => alert('Utilisateur introuvable.'),
    });
  }

  deleteUser(u: AppUser): void {
    if (u.id == null) return;
    const me = this.auth.getCurrentUser();
    if (me && String(me.userId) === String(u.id)) {
      alert('Vous ne pouvez pas supprimer votre propre compte.');
      return;
    }
    if (
      u.role === 'super_admin' &&
      this.usersApi.countSuperAdmins(this.allUsers) <= 1
    ) {
      alert('Impossible de supprimer le dernier super-administrateur.');
      return;
    }
    if (!confirm(`Supprimer le compte « ${u.email} » ?`)) return;

    this.usersApi.deleteUser(u.id).subscribe({
      next: () => {
        this.audit
          .log('SUPPRESSION_ADMIN', 'user', String(u.id), u.email)
          .subscribe();
        this.reload();
      },
      error: () => alert('Suppression impossible.'),
    });
  }
}

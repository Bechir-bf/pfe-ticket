import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminActivity } from '../../core/models/admin-activity.model';
import { AdminAuditService } from '../../core/services/admin-audit.service';

@Component({
  selector: 'app-super-admin-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './super-admin-activity.component.html',
  styleUrls: ['./super-admin-activity.component.scss'],
})
export class SuperAdminActivityComponent implements OnInit {
  activities: AdminActivity[] = [];
  loading = true;
  error: string | null = null;

  constructor(private readonly audit: AdminAuditService) {}

  ngOnInit(): void {
    this.audit.getActivities().subscribe({
      next: (list) => {
        this.activities = [...list].sort((a, b) => {
          const ta = new Date(a.createdAt).getTime();
          const tb = new Date(b.createdAt).getTime();
          return tb - ta;
        });
        this.loading = false;
      },
      error: () => {
        this.error = 'Impossible de charger le journal.';
        this.loading = false;
      },
    });
  }
}

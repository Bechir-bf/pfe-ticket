import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Notification {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="notification"
      class="notification notification-{{ notification.type }}"
      [class.show]="true"
    >
      <div class="notification-content">
        <i [class]="getIconClass()"></i>
        <span class="notification-message">{{ notification.message }}</span>
        <button
          class="notification-close"
          (click)="close()"
          aria-label="Fermer"
        >
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        animation: slideIn 0.3s ease forwards;
      }

      .notification.show {
        transform: translateX(0);
      }

      .notification-content {
        display: flex;
        align-items: center;
        padding: 1rem;
        gap: 0.75rem;
      }

      .notification-message {
        flex: 1;
        font-size: 0.9rem;
        font-weight: 500;
      }

      .notification-close {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 4px;
        transition: background-color 0.2s ease;
      }

      .notification-close:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }

      .notification-success {
        background: #10b981;
        color: white;
      }

      .notification-error {
        background: #ef4444;
        color: white;
      }

      .notification-warning {
        background: #f59e0b;
        color: white;
      }

      .notification-info {
        background: #3b82f6;
        color: white;
      }

      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }

      @media (max-width: 768px) {
        .notification {
          left: 20px;
          right: 20px;
          min-width: auto;
          transform: translateY(-100%);
        }

        @keyframes slideIn {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      }
    `,
  ],
})
export class NotificationComponent {
  @Input() notification: Notification | null = null;
  @Output() closeNotification = new EventEmitter<void>();

  getIconClass(): string {
    if (!this.notification) return '';

    const iconMap = {
      success: 'fas fa-check-circle',
      error: 'fas fa-exclamation-circle',
      warning: 'fas fa-exclamation-triangle',
      info: 'fas fa-info-circle',
    };

    return iconMap[this.notification.type] || 'fas fa-info-circle';
  }

  close(): void {
    this.closeNotification.emit();
  }
}

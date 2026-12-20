import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="position-fixed top-0 end-0 p-3" style="z-index: 1090; max-width: 420px; width: 100%;">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="alert shadow-sm d-flex align-items-center justify-content-between gap-2 mb-2 py-2 px-3"
             [ngClass]="'alert-' + toast.type" role="alert">
          <span class="small fw-medium">{{ toast.text }}</span>
          <button type="button" class="btn-close btn-sm" aria-label="Close"
                  (click)="toastService.dismiss(toast.id)"></button>
        </div>
      }
    </div>
  `
})
export class ToastContainerComponent {
  constructor(readonly toastService: ToastService) {}
}

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div class="modal-backdrop-custom" role="dialog" aria-modal="true">
        <div class="modal-dialog-custom" style="max-width: 460px;">
          <div class="p-4">
            <div class="d-flex align-items-start gap-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                   style="width: 44px; height: 44px; background-color: #1B1212; color: #E58C86; border: 1px solid #4A2322;">
                <i class="bi bi-exclamation-triangle-fill fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <h5 class="fw-semibold mb-1">{{ title }}</h5>
                <p class="text-muted mb-0 small">{{ message }}</p>
              </div>
            </div>
            <div class="d-flex justify-content-end gap-2 mt-4">
              <button type="button" class="btn btn-outline-secondary" [disabled]="busy" (click)="cancelled.emit()">
                Cancel
              </button>
              <button type="button" class="btn" [ngClass]="confirmButtonClass" [disabled]="busy" (click)="confirmed.emit()">
                @if (busy) {
                  <span class="spinner-border spinner-border-sm me-1"></span>
                }
                {{ confirmLabel }}
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class ConfirmDialogComponent {
  @Input() open = false;
  @Input() title = 'Confirm Action';
  @Input() message = 'Are you sure you want to proceed?';
  @Input() confirmLabel = 'Confirm';
  @Input() confirmButtonClass = 'btn-danger';
  @Input() busy = false;

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();
}

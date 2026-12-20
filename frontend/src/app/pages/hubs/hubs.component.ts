import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hub } from '../../models/logistics.models';
import { HubService } from '../../services/hub.service';
import { ToastService } from '../../services/toast.service';
import { extractApiErrorMessage } from '../../services/api-error.util';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

type HubSortKey = 'hubCode' | 'hubName' | 'city';

@Component({
  selector: 'app-hubs',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ConfirmDialogComponent],
  templateUrl: './hubs.component.html'
})
export class HubsComponent implements OnInit {
  readonly hubs = signal<Hub[]>([]);
  readonly sortKey = signal<HubSortKey>('hubCode');
  readonly sortAsc = signal(true);
  readonly sortedHubs = computed(() => {
    const key = this.sortKey();
    const dir = this.sortAsc() ? 1 : -1;
    return [...this.hubs()].sort((a, b) => a[key].localeCompare(b[key]) * dir);
  });

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  searchTerm = '';
  modalOpen = false;
  editingHubId: number | null = null;
  confirmDeleteTarget: Hub | null = null;
  deleting = false;

  readonly form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly hubService: HubService,
    private readonly toastService: ToastService
  ) {
    this.form = this.fb.group({
      hubCode: ['', [Validators.required, Validators.maxLength(30)]],
      hubName: ['', [Validators.required, Validators.maxLength(120)]],
      city: ['', [Validators.required, Validators.maxLength(80)]],
      address: ['', [Validators.required, Validators.maxLength(255)]],
      contactNumber: ['', [Validators.required, Validators.pattern(/^[+0-9\-\s()]{7,25}$/)]]
    });
  }

  ngOnInit(): void {
    this.loadHubs();
  }

  toggleSort(key: HubSortKey): void {
    if (this.sortKey() === key) {
      this.sortAsc.update((v) => !v);
    } else {
      this.sortKey.set(key);
      this.sortAsc.set(true);
    }
  }

  loadHubs(): void {
    this.loading.set(true);
    this.error.set(null);
    this.hubService.getAll(this.searchTerm).subscribe({
      next: (rows) => {
        this.hubs.set(rows);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(extractApiErrorMessage(err, 'Failed to load hubs.'));
        this.loading.set(false);
      }
    });
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.loadHubs();
  }

  openCreateModal(): void {
    this.editingHubId = null;
    this.form.reset({
      hubCode: `HUB-${Math.floor(100 + Math.random() * 900)}`,
      hubName: '',
      city: '',
      address: '',
      contactNumber: ''
    });
    this.modalOpen = true;
  }

  openEditModal(hub: Hub): void {
    this.editingHubId = hub.hubId;
    this.form.reset({
      hubCode: hub.hubCode,
      hubName: hub.hubName,
      city: hub.city,
      address: hub.address,
      contactNumber: hub.contactNumber
    });
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  saveHub(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const payload = this.form.getRawValue();
    const request$ = this.editingHubId
      ? this.hubService.update(this.editingHubId, payload)
      : this.hubService.create(payload);

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.modalOpen = false;
        this.toastService.success(
          this.editingHubId ? `Hub '${saved.hubName}' updated.` : `Hub '${saved.hubName}' created.`
        );
        this.loadHubs();
      },
      error: (err) => {
        this.saving.set(false);
        this.toastService.error(extractApiErrorMessage(err, 'Unable to save hub.'));
      }
    });
  }

  requestDelete(hub: Hub): void {
    this.confirmDeleteTarget = hub;
  }

  confirmDelete(): void {
    if (!this.confirmDeleteTarget) {
      return;
    }
    const target = this.confirmDeleteTarget;
    this.deleting = true;
    this.hubService.delete(target.hubId).subscribe({
      next: () => {
        this.deleting = false;
        this.confirmDeleteTarget = null;
        this.toastService.success(`Hub '${target.hubName}' deleted.`);
        this.loadHubs();
      },
      error: (err) => {
        this.deleting = false;
        this.confirmDeleteTarget = null;
        this.toastService.error(extractApiErrorMessage(err, 'Unable to delete hub.'));
      }
    });
  }

  hasError(controlName: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }
}

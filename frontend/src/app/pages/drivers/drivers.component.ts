import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Driver, DriverAvailability } from '../../models/logistics.models';
import { DriverService } from '../../services/driver.service';
import { ToastService } from '../../services/toast.service';
import { extractApiErrorMessage } from '../../services/api-error.util';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge.component';

type DriverSortKey = 'driverCode' | 'fullName' | 'availabilityStatus';

@Component({
  selector: 'app-drivers',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ConfirmDialogComponent, StatusBadgeComponent],
  templateUrl: './drivers.component.html'
})
export class DriversComponent implements OnInit {
  readonly drivers = signal<Driver[]>([]);
  readonly sortKey = signal<DriverSortKey>('driverCode');
  readonly sortAsc = signal(true);
  readonly sortedDrivers = computed(() => {
    const key = this.sortKey();
    const dir = this.sortAsc() ? 1 : -1;
    return [...this.drivers()].sort((a, b) => a[key].localeCompare(b[key]) * dir);
  });

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  searchTerm = '';
  availabilityFilter: DriverAvailability | '' = '';
  modalOpen = false;
  editingDriverId: number | null = null;
  confirmDeleteTarget: Driver | null = null;
  deleting = false;

  readonly availabilityOptions: DriverAvailability[] = ['AVAILABLE', 'ON_DUTY', 'ON_LEAVE', 'INACTIVE'];
  readonly form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly driverService: DriverService,
    private readonly toastService: ToastService
  ) {
    this.form = this.fb.group({
      driverCode: ['', [Validators.required, Validators.maxLength(30)]],
      fullName: ['', [Validators.required, Validators.maxLength(120)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+0-9\-\s()]{7,25}$/)]],
      licenceNumber: ['', [Validators.required, Validators.maxLength(50)]],
      availabilityStatus: ['AVAILABLE', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadDrivers();
  }

  toggleSort(key: DriverSortKey): void {
    if (this.sortKey() === key) {
      this.sortAsc.update((v) => !v);
    } else {
      this.sortKey.set(key);
      this.sortAsc.set(true);
    }
  }

  loadDrivers(): void {
    this.loading.set(true);
    this.error.set(null);
    this.driverService.getAll(this.searchTerm, this.availabilityFilter).subscribe({
      next: (rows) => {
        this.drivers.set(rows);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(extractApiErrorMessage(err, 'Failed to load drivers.'));
        this.loading.set(false);
      }
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.availabilityFilter = '';
    this.loadDrivers();
  }

  openCreateModal(): void {
    this.editingDriverId = null;
    this.form.reset({
      driverCode: `DRV-${Math.floor(2000 + Math.random() * 8000)}`,
      fullName: '',
      phone: '',
      licenceNumber: '',
      availabilityStatus: 'AVAILABLE'
    });
    this.modalOpen = true;
  }

  openEditModal(driver: Driver): void {
    this.editingDriverId = driver.driverId;
    this.form.reset({
      driverCode: driver.driverCode,
      fullName: driver.fullName,
      phone: driver.phone,
      licenceNumber: driver.licenceNumber,
      availabilityStatus: driver.availabilityStatus
    });
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  saveDriver(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const payload = this.form.getRawValue();
    const request$ = this.editingDriverId
      ? this.driverService.update(this.editingDriverId, payload)
      : this.driverService.create(payload);

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.modalOpen = false;
        this.toastService.success(
          this.editingDriverId
            ? `Driver '${saved.fullName}' updated.`
            : `Driver '${saved.fullName}' registered.`
        );
        this.loadDrivers();
      },
      error: (err) => {
        this.saving.set(false);
        this.toastService.error(extractApiErrorMessage(err, 'Unable to save driver.'));
      }
    });
  }

  changeAvailability(driver: Driver, newStatus: DriverAvailability): void {
    if (driver.availabilityStatus === newStatus) {
      return;
    }
    this.driverService.updateAvailability(driver.driverId, newStatus).subscribe({
      next: (updated) => {
        this.toastService.success(`${updated.fullName} marked as ${updated.availabilityStatus}.`);
        this.loadDrivers();
      },
      error: (err) => {
        this.toastService.error(extractApiErrorMessage(err, 'Failed to update availability.'));
        this.loadDrivers();
      }
    });
  }

  requestDelete(driver: Driver): void {
    this.confirmDeleteTarget = driver;
  }

  confirmDelete(): void {
    if (!this.confirmDeleteTarget) {
      return;
    }
    const target = this.confirmDeleteTarget;
    this.deleting = true;
    this.driverService.delete(target.driverId).subscribe({
      next: () => {
        this.deleting = false;
        this.confirmDeleteTarget = null;
        this.toastService.success(`Driver '${target.fullName}' deleted.`);
        this.loadDrivers();
      },
      error: (err) => {
        this.deleting = false;
        this.confirmDeleteTarget = null;
        this.toastService.error(extractApiErrorMessage(err, 'Unable to delete driver.'));
      }
    });
  }

  hasError(controlName: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }
}

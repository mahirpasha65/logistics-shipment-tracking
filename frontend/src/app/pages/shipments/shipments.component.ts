import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import {
  Customer,
  Driver,
  Hub,
  Shipment,
  ShipmentRequest,
  ShipmentStatus
} from '../../models/logistics.models';
import { ShipmentService } from '../../services/shipment.service';
import { CustomerService } from '../../services/customer.service';
import { DriverService } from '../../services/driver.service';
import { HubService } from '../../services/hub.service';
import { TrackingService } from '../../services/tracking.service';
import { ToastService } from '../../services/toast.service';
import { extractApiErrorMessage } from '../../services/api-error.util';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge.component';

type ShipmentSortKey = 'trackingNumber' | 'customerName' | 'expectedDeliveryDate' | 'weight' | 'shipmentStatus';

@Component({
  selector: 'app-shipments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    ConfirmDialogComponent,
    StatusBadgeComponent
  ],
  templateUrl: './shipments.component.html'
})
export class ShipmentsComponent implements OnInit {
  readonly shipments = signal<Shipment[]>([]);
  readonly sortKey = signal<ShipmentSortKey | null>(null);
  readonly sortAsc = signal(true);
  readonly sortedShipments = computed(() => {
    const key = this.sortKey();
    const list = [...this.shipments()];
    if (!key) {
      return list;
    }
    const dir = this.sortAsc() ? 1 : -1;
    return list.sort((a, b) => {
      if (key === 'weight') {
        return (a.weight - b.weight) * dir;
      }
      return String(a[key]).localeCompare(String(b[key])) * dir;
    });
  });

  readonly customers = signal<Customer[]>([]);
  readonly drivers = signal<Driver[]>([]);
  readonly hubs = signal<Hub[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly generatingTracking = signal(false);
  readonly error = signal<string | null>(null);
  readonly detailShipment = signal<Shipment | null>(null);

  searchTerm = '';
  statusFilter: ShipmentStatus | '' = '';
  hubFilter = '';
  driverFilter = '';

  modalOpen = false;
  editingShipment: Shipment | null = null;
  confirmDeleteTarget: Shipment | null = null;
  confirmCancelTarget: Shipment | null = null;
  actionBusy = false;

  readonly allStatuses: ShipmentStatus[] = [
    'REGISTERED',
    'PICKED_UP',
    'IN_TRANSIT',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'DELAYED',
    'CANCELLED'
  ];

  readonly form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly shipmentService: ShipmentService,
    private readonly customerService: CustomerService,
    private readonly driverService: DriverService,
    private readonly hubService: HubService,
    private readonly trackingService: TrackingService,
    private readonly toastService: ToastService
  ) {
    this.form = this.fb.group({
      trackingNumber: ['', [Validators.maxLength(40)]],
      customerId: [null, [Validators.required]],
      originHubId: [null, [Validators.required]],
      driverId: [null],
      destinationAddress: ['', [Validators.required, Validators.maxLength(255)]],
      destinationCity: ['', [Validators.required, Validators.maxLength(80)]],
      expectedDeliveryDate: ['', [Validators.required]],
      weight: [null, [Validators.required, Validators.min(0.01)]],
      shipmentStatus: ['REGISTERED'],
      remarks: ['']
    });
  }

  ngOnInit(): void {
    this.loadReferenceAndShipments();
  }

  toggleSort(key: ShipmentSortKey): void {
    if (this.sortKey() === key) {
      this.sortAsc.update((v) => !v);
    } else {
      this.sortKey.set(key);
      this.sortAsc.set(true);
    }
  }

  loadReferenceAndShipments(): void {
    this.loading.set(true);
    this.error.set(null);
    forkJoin({
      customers: this.customerService.getAll(),
      drivers: this.driverService.getAll(),
      hubs: this.hubService.getAll(),
      shipments: this.shipmentService.getAll()
    }).subscribe({
      next: ({ customers, drivers, hubs, shipments }) => {
        this.customers.set(customers);
        this.drivers.set(drivers);
        this.hubs.set(hubs);
        this.shipments.set(shipments);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(extractApiErrorMessage(err, 'Failed to load shipments data.'));
        this.loading.set(false);
      }
    });
  }

  loadShipments(): void {
    this.loading.set(true);
    this.error.set(null);
    this.shipmentService
      .getAll({
        search: this.searchTerm,
        status: this.statusFilter,
        hubId: this.hubFilter ? Number(this.hubFilter) : null,
        driverId: this.driverFilter ? Number(this.driverFilter) : null
      })
      .subscribe({
        next: (rows) => {
          this.shipments.set(rows);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(extractApiErrorMessage(err, 'Failed to filter shipments.'));
          this.loading.set(false);
        }
      });
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '';
    this.hubFilter = '';
    this.driverFilter = '';
    this.sortKey.set(null);
    this.loadShipments();
  }

  openCreateModal(): void {
    this.editingShipment = null;
    const defaultDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    this.form.reset({
      trackingNumber: '',
      customerId: this.customers()[0]?.customerId ?? null,
      originHubId: this.hubs()[0]?.hubId ?? null,
      driverId: null,
      destinationAddress: '',
      destinationCity: '',
      expectedDeliveryDate: defaultDate,
      weight: 5.0,
      shipmentStatus: 'REGISTERED',
      remarks: ''
    });
    this.modalOpen = true;
    this.generateTrackingNumber();
  }

  openEditModal(s: Shipment): void {
    this.editingShipment = s;
    this.form.reset({
      trackingNumber: s.trackingNumber,
      customerId: s.customerId,
      originHubId: s.originHubId,
      driverId: s.driverId,
      destinationAddress: s.destinationAddress,
      destinationCity: s.destinationCity,
      expectedDeliveryDate: s.expectedDeliveryDate,
      weight: s.weight,
      shipmentStatus: s.shipmentStatus,
      remarks: ''
    });
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  generateTrackingNumber(): void {
    this.generatingTracking.set(true);
    this.shipmentService.generateTrackingNumber().subscribe({
      next: ({ trackingNumber }) => {
        this.form.patchValue({ trackingNumber });
        this.generatingTracking.set(false);
      },
      error: (err) => {
        this.generatingTracking.set(false);
        this.toastService.error(extractApiErrorMessage(err, 'Could not generate tracking number.'));
      }
    });
  }

  saveShipment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const raw = this.form.getRawValue();
    const payload: ShipmentRequest = {
      trackingNumber: raw.trackingNumber ? String(raw.trackingNumber).trim() : undefined,
      customerId: Number(raw.customerId),
      originHubId: Number(raw.originHubId),
      driverId: raw.driverId ? Number(raw.driverId) : null,
      destinationAddress: raw.destinationAddress,
      destinationCity: raw.destinationCity,
      expectedDeliveryDate: raw.expectedDeliveryDate,
      weight: Number(raw.weight),
      shipmentStatus: this.editingShipment ? raw.shipmentStatus : 'REGISTERED',
      remarks: raw.remarks || undefined,
      updatedBy: 'operations-portal'
    };

    const request$ = this.editingShipment
      ? this.shipmentService.update(this.editingShipment.shipmentId, payload)
      : this.shipmentService.create(payload);

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.modalOpen = false;
        this.toastService.success(
          this.editingShipment
            ? `Shipment ${saved.trackingNumber} updated.`
            : `Shipment ${saved.trackingNumber} created.`
        );
        if (this.detailShipment()?.shipmentId === saved.shipmentId) {
          this.detailShipment.set(saved);
        }
        this.loadShipments();
      },
      error: (err) => {
        this.saving.set(false);
        this.toastService.error(extractApiErrorMessage(err, 'Failed to save shipment.'));
      }
    });
  }

  openDetails(s: Shipment): void {
    this.detailShipment.set(s);
  }

  canCancel(s: Shipment): boolean {
    return s.shipmentStatus !== 'DELIVERED' && s.shipmentStatus !== 'CANCELLED';
  }

  requestCancel(s: Shipment): void {
    this.confirmCancelTarget = s;
  }

  confirmCancelShipment(): void {
    if (!this.confirmCancelTarget) {
      return;
    }
    const target = this.confirmCancelTarget;
    this.actionBusy = true;
    this.trackingService
      .appendEvent({
        shipmentId: target.shipmentId,
        eventStatus: 'CANCELLED',
        hubId: target.originHubId,
        remarks: 'Shipment cancelled via Operations Portal.',
        updatedBy: 'operations-admin'
      })
      .subscribe({
        next: () => {
          this.actionBusy = false;
          this.confirmCancelTarget = null;
          this.toastService.success(`Shipment ${target.trackingNumber} cancelled.`);
          this.detailShipment.set(null);
          this.loadShipments();
        },
        error: (err) => {
          this.actionBusy = false;
          this.confirmCancelTarget = null;
          this.toastService.error(extractApiErrorMessage(err, 'Could not cancel shipment.'));
        }
      });
  }

  requestDelete(s: Shipment): void {
    this.confirmDeleteTarget = s;
  }

  confirmDeleteShipment(): void {
    if (!this.confirmDeleteTarget) {
      return;
    }
    const target = this.confirmDeleteTarget;
    this.actionBusy = true;
    this.shipmentService.delete(target.shipmentId).subscribe({
      next: () => {
        this.actionBusy = false;
        this.confirmDeleteTarget = null;
        this.detailShipment.set(null);
        this.toastService.success(`Shipment ${target.trackingNumber} deleted.`);
        this.loadShipments();
      },
      error: (err) => {
        this.actionBusy = false;
        this.confirmDeleteTarget = null;
        this.toastService.error(extractApiErrorMessage(err, 'Deletion blocked by business rules.'));
      }
    });
  }

  hasError(controlName: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }
}

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  Hub,
  Shipment,
  ShipmentStatus,
  ShipmentTimeline
} from '../../models/logistics.models';
import { ShipmentService } from '../../services/shipment.service';
import { TrackingService } from '../../services/tracking.service';
import { HubService } from '../../services/hub.service';
import { ToastService } from '../../services/toast.service';
import { extractApiErrorMessage } from '../../services/api-error.util';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge.component';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, StatusBadgeComponent],
  templateUrl: './tracking.component.html'
})
export class TrackingComponent implements OnInit {
  readonly timeline = signal<ShipmentTimeline | null>(null);
  readonly quickShipments = signal<Shipment[]>([]);
  readonly hubs = signal<Hub[]>([]);
  readonly loading = signal(false);
  readonly appending = signal(false);
  readonly error = signal<string | null>(null);

  trackingInput = '';
  readonly eventForm: FormGroup;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly fb: FormBuilder,
    private readonly shipmentService: ShipmentService,
    private readonly trackingService: TrackingService,
    private readonly hubService: HubService,
    private readonly toastService: ToastService
  ) {
    this.eventForm = this.fb.group({
      eventStatus: ['', [Validators.required]],
      hubId: [null],
      remarks: ['', [Validators.required, Validators.maxLength(500)]],
      updatedBy: ['Operations Desk', [Validators.required, Validators.maxLength(100)]]
    });
  }

  ngOnInit(): void {
    this.hubService.getAll().subscribe({
      next: (rows) => this.hubs.set(rows)
    });
    this.shipmentService.getAll().subscribe({
      next: (rows) => this.quickShipments.set(rows.slice(0, 8))
    });

    this.route.queryParamMap.subscribe((params) => {
      const tn = params.get('tn');
      if (tn && tn.trim()) {
        this.trackingInput = tn.trim();
        this.lookupTracking();
      }
    });
  }

  selectQuickTracking(tn: string): void {
    this.trackingInput = tn;
    this.lookupTracking();
  }

  lookupTracking(): void {
    const query = this.trackingInput.trim();
    if (!query) {
      this.error.set('Please enter a tracking number.');
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.shipmentService.getTimeline(query).subscribe({
      next: (data) => {
        this.timeline.set(data);
        this.loading.set(false);
        const nextStatus: ShipmentStatus | '' = data.allowedNextStatuses?.[0] ?? '';
        this.eventForm.reset({
          eventStatus: nextStatus,
          hubId: data.shipment.originHubId,
          remarks: '',
          updatedBy: 'Operations Desk'
        });
      },
      error: (err) => {
        this.timeline.set(null);
        this.loading.set(false);
        this.error.set(extractApiErrorMessage(err, 'Tracking number not found.'));
      }
    });
  }

  appendTrackingEvent(): void {
    const current = this.timeline();
    if (!current || this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    this.appending.set(true);
    const raw = this.eventForm.getRawValue();
    this.trackingService
      .appendEvent({
        shipmentId: current.shipment.shipmentId,
        eventStatus: raw.eventStatus,
        hubId: raw.hubId ? Number(raw.hubId) : null,
        remarks: raw.remarks,
        updatedBy: raw.updatedBy
      })
      .subscribe({
        next: (created) => {
          this.appending.set(false);
          this.toastService.success(
            `Appended tracking event '${created.eventStatus}' for ${created.trackingNumber}.`
          );
          this.lookupTracking();
        },
        error: (err) => {
          this.appending.set(false);
          this.toastService.error(extractApiErrorMessage(err, 'Failed to append tracking event.'));
        }
      });
  }

  hasError(controlName: string): boolean {
    const ctrl = this.eventForm.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }
}

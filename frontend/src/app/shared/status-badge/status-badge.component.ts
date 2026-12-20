import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DriverAvailability, ShipmentStatus } from '../../models/logistics.models';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge rounded-2 px-2 py-1 fw-semibold" style="font-size: 0.72rem;" [ngStyle]="badgeStyle">
      {{ label }}
    </span>
  `
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: ShipmentStatus | DriverAvailability | string;

  get label(): string {
    return (this.status || '').replace(/_/g, ' ');
  }

  get badgeStyle(): Record<string, string> {
    switch (this.status) {
      case 'REGISTERED':
      case 'PICKED_UP':
      case 'ON_LEAVE':
        return {
          'background-color': 'rgba(196, 162, 89, 0.14)',
          color: '#D4B672',
          border: '1px solid rgba(196, 162, 89, 0.36)'
        };
      case 'IN_TRANSIT':
      case 'ON_DUTY':
        return {
          'background-color': 'rgba(47, 143, 91, 0.14)',
          color: '#82C99F',
          border: '1px solid rgba(47, 143, 91, 0.38)'
        };
      case 'OUT_FOR_DELIVERY':
      case 'DELIVERED':
      case 'AVAILABLE':
        return {
          'background-color': 'rgba(30, 107, 66, 0.38)',
          color: '#EAE6DC',
          border: '1px solid #2F8F5B'
        };
      case 'DELAYED':
        return {
          'background-color': 'rgba(181, 83, 77, 0.24)',
          color: '#E59B95',
          border: '1px solid rgba(181, 83, 77, 0.55)'
        };
      case 'CANCELLED':
      case 'INACTIVE':
        return {
          'background-color': '#1C1313',
          color: '#C78681',
          border: '1px solid #4B2927'
        };
      default:
        return {
          'background-color': '#191C1A',
          color: '#EAE6DC',
          border: '1px solid #262A28'
        };
    }
  }
}

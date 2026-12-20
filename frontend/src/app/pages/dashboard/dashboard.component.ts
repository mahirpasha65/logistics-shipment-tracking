import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardSummary, ShipmentStatus } from '../../models/logistics.models';
import { DashboardService } from '../../services/dashboard.service';
import { extractApiErrorMessage } from '../../services/api-error.util';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge.component';

interface DonutSegment {
  status: ShipmentStatus;
  count: number;
  percent: number;
  color: string;
  dashArray: string;
  dashOffset: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusBadgeComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly summary = signal<DashboardSummary | null>(null);

  readonly donutSegments = computed<DonutSegment[]>(() => {
    const data = this.summary();
    if (!data || data.totalShipments <= 0) {
      return [];
    }
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    let accumulatedOffset = 0;

    return data.statusDistribution
      .filter((item) => item.count > 0)
      .map((item) => {
        const ratio = item.count / data.totalShipments;
        const length = ratio * circumference;
        const segment: DonutSegment = {
          status: item.status,
          count: item.count,
          percent: Math.round(ratio * 100),
          color: this.statusColorHex(item.status),
          dashArray: `${length} ${circumference - length}`,
          dashOffset: -accumulatedOffset
        };
        accumulatedOffset += length;
        return segment;
      });
  });

  constructor(private readonly dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading.set(true);
    this.error.set(null);
    this.dashboardService.getSummary().subscribe({
      next: (data) => {
        this.summary.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(extractApiErrorMessage(err, 'Failed to load dashboard metrics.'));
        this.loading.set(false);
      }
    });
  }

  barPercent(count: number): number {
    const total = this.summary()?.totalShipments ?? 0;
    if (total <= 0) {
      return 0;
    }
    return Math.round((count / total) * 100);
  }

  statusColorHex(status: ShipmentStatus): string {
    switch (status) {
      case 'REGISTERED':
        return '#C4A259';
      case 'PICKED_UP':
        return '#9C7E40';
      case 'IN_TRANSIT':
        return '#3A7D58';
      case 'OUT_FOR_DELIVERY':
        return '#2F8F5B';
      case 'DELIVERED':
        return '#4EA071';
      case 'DELAYED':
        return '#B5534D';
      case 'CANCELLED':
        return '#7D413E';
      default:
        return '#C4A259';
    }
  }
}

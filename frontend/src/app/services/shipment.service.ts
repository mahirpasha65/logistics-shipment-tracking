import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Shipment,
  ShipmentRequest,
  ShipmentStatus,
  ShipmentTimeline
} from '../models/logistics.models';

@Injectable({ providedIn: 'root' })
export class ShipmentService {
  private readonly url = `${environment.apiBaseUrl}/shipments`;

  constructor(private readonly http: HttpClient) {}

  getAll(filters?: {
    search?: string;
    status?: ShipmentStatus | '';
    hubId?: number | null;
    driverId?: number | null;
  }): Observable<Shipment[]> {
    let params = new HttpParams();
    if (filters?.search && filters.search.trim()) {
      params = params.set('search', filters.search.trim());
    }
    if (filters?.status) {
      params = params.set('status', filters.status);
    }
    if (filters?.hubId) {
      params = params.set('hubId', String(filters.hubId));
    }
    if (filters?.driverId) {
      params = params.set('driverId', String(filters.driverId));
    }
    return this.http.get<Shipment[]>(this.url, { params });
  }

  getById(id: number): Observable<Shipment> {
    return this.http.get<Shipment>(`${this.url}/${id}`);
  }

  generateTrackingNumber(): Observable<{ trackingNumber: string }> {
    return this.http.get<{ trackingNumber: string }>(`${this.url}/generate-tracking-number`);
  }

  getTimeline(trackingNumber: string): Observable<ShipmentTimeline> {
    return this.http.get<ShipmentTimeline>(`${this.url}/${encodeURIComponent(trackingNumber.trim())}/timeline`);
  }

  create(payload: ShipmentRequest): Observable<Shipment> {
    return this.http.post<Shipment>(this.url, payload);
  }

  update(id: number, payload: ShipmentRequest): Observable<Shipment> {
    return this.http.put<Shipment>(`${this.url}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

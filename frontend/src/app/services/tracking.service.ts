import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { TrackingEvent, TrackingEventRequest } from '../models/logistics.models';

@Injectable({ providedIn: 'root' })
export class TrackingService {
  private readonly url = `${environment.apiBaseUrl}/tracking-events`;

  constructor(private readonly http: HttpClient) {}

  getEvents(shipmentId?: number, trackingNumber?: string): Observable<TrackingEvent[]> {
    let params = new HttpParams();
    if (shipmentId) {
      params = params.set('shipmentId', String(shipmentId));
    } else if (trackingNumber && trackingNumber.trim()) {
      params = params.set('trackingNumber', trackingNumber.trim());
    }
    return this.http.get<TrackingEvent[]>(this.url, { params });
  }

  appendEvent(payload: TrackingEventRequest): Observable<TrackingEvent> {
    return this.http.post<TrackingEvent>(this.url, payload);
  }
}

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Driver, DriverAvailability, DriverRequest } from '../models/logistics.models';

@Injectable({ providedIn: 'root' })
export class DriverService {
  private readonly url = `${environment.apiBaseUrl}/drivers`;

  constructor(private readonly http: HttpClient) {}

  getAll(search?: string, availability?: DriverAvailability | ''): Observable<Driver[]> {
    let params = new HttpParams();
    if (search && search.trim()) {
      params = params.set('search', search.trim());
    }
    if (availability) {
      params = params.set('availability', availability);
    }
    return this.http.get<Driver[]>(this.url, { params });
  }

  getById(id: number): Observable<Driver> {
    return this.http.get<Driver>(`${this.url}/${id}`);
  }

  create(payload: DriverRequest): Observable<Driver> {
    return this.http.post<Driver>(this.url, payload);
  }

  update(id: number, payload: DriverRequest): Observable<Driver> {
    return this.http.put<Driver>(`${this.url}/${id}`, payload);
  }

  updateAvailability(id: number, availabilityStatus: DriverAvailability): Observable<Driver> {
    return this.http.patch<Driver>(`${this.url}/${id}/availability`, { availabilityStatus });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

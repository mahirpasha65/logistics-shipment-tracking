import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Hub, HubRequest } from '../models/logistics.models';

@Injectable({ providedIn: 'root' })
export class HubService {
  private readonly url = `${environment.apiBaseUrl}/hubs`;

  constructor(private readonly http: HttpClient) {}

  getAll(search?: string): Observable<Hub[]> {
    let params = new HttpParams();
    if (search && search.trim()) {
      params = params.set('search', search.trim());
    }
    return this.http.get<Hub[]>(this.url, { params });
  }

  getById(id: number): Observable<Hub> {
    return this.http.get<Hub>(`${this.url}/${id}`);
  }

  create(payload: HubRequest): Observable<Hub> {
    return this.http.post<Hub>(this.url, payload);
  }

  update(id: number, payload: HubRequest): Observable<Hub> {
    return this.http.put<Hub>(`${this.url}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

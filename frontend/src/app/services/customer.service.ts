import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Customer, CustomerRequest } from '../models/logistics.models';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly url = `${environment.apiBaseUrl}/customers`;

  constructor(private readonly http: HttpClient) {}

  getAll(search?: string): Observable<Customer[]> {
    let params = new HttpParams();
    if (search && search.trim()) {
      params = params.set('search', search.trim());
    }
    return this.http.get<Customer[]>(this.url, { params });
  }

  getById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.url}/${id}`);
  }

  create(payload: CustomerRequest): Observable<Customer> {
    return this.http.post<Customer>(this.url, payload);
  }

  update(id: number, payload: CustomerRequest): Observable<Customer> {
    return this.http.put<Customer>(`${this.url}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

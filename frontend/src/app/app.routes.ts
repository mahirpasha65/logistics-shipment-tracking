import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CustomersComponent } from './pages/customers/customers.component';
import { DriversComponent } from './pages/drivers/drivers.component';
import { HubsComponent } from './pages/hubs/hubs.component';
import { ShipmentsComponent } from './pages/shipments/shipments.component';
import { TrackingComponent } from './pages/tracking/tracking.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | LogiTrack' },
  { path: 'shipments', component: ShipmentsComponent, title: 'Shipments | LogiTrack' },
  { path: 'tracking', component: TrackingComponent, title: 'Tracking | LogiTrack' },
  { path: 'customers', component: CustomersComponent, title: 'Customers | LogiTrack' },
  { path: 'drivers', component: DriversComponent, title: 'Drivers | LogiTrack' },
  { path: 'hubs', component: HubsComponent, title: 'Hubs | LogiTrack' },
  { path: '**', redirectTo: 'dashboard' }
];

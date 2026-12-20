export type CustomerType = 'INDIVIDUAL' | 'CORPORATE' | 'ECOMMERCE' | 'ENTERPRISE';

export type DriverAvailability = 'AVAILABLE' | 'ON_DUTY' | 'ON_LEAVE' | 'INACTIVE';

export type ShipmentStatus =
  | 'REGISTERED'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'DELAYED'
  | 'CANCELLED';

export interface Customer {
  customerId: number;
  customerCode: string;
  name: string;
  phone: string;
  email: string;
  customerType: CustomerType;
}

export interface CustomerRequest {
  customerCode: string;
  name: string;
  phone: string;
  email: string;
  customerType: CustomerType;
}

export interface Driver {
  driverId: number;
  driverCode: string;
  fullName: string;
  phone: string;
  licenceNumber: string;
  availabilityStatus: DriverAvailability;
}

export interface DriverRequest {
  driverCode: string;
  fullName: string;
  phone: string;
  licenceNumber: string;
  availabilityStatus: DriverAvailability;
}

export interface Hub {
  hubId: number;
  hubCode: string;
  hubName: string;
  city: string;
  address: string;
  contactNumber: string;
}

export interface HubRequest {
  hubCode: string;
  hubName: string;
  city: string;
  address: string;
  contactNumber: string;
}

export interface Shipment {
  shipmentId: number;
  trackingNumber: string;
  customerId: number;
  customerCode: string;
  customerName: string;
  customerPhone: string;
  driverId: number | null;
  driverCode: string | null;
  driverName: string | null;
  driverPhone: string | null;
  originHubId: number;
  originHubCode: string;
  originHubName: string;
  originHubCity: string;
  destinationAddress: string;
  destinationCity: string;
  createdDate: string;
  expectedDeliveryDate: string;
  shipmentStatus: ShipmentStatus;
  weight: number;
  overdue: boolean;
}

export interface ShipmentRequest {
  trackingNumber?: string;
  customerId: number;
  driverId?: number | null;
  originHubId: number;
  destinationAddress: string;
  destinationCity: string;
  expectedDeliveryDate: string;
  shipmentStatus?: ShipmentStatus;
  weight: number;
  remarks?: string;
  updatedBy?: string;
}

export interface TrackingEvent {
  eventId: number;
  shipmentId: number;
  trackingNumber: string;
  eventDateTime: string;
  eventStatus: ShipmentStatus;
  hubId: number | null;
  hubCode: string | null;
  hubName: string | null;
  hubCity: string | null;
  remarks: string;
  updatedBy: string;
}

export interface TrackingEventRequest {
  shipmentId?: number;
  trackingNumber?: string;
  eventDateTime?: string;
  eventStatus: ShipmentStatus;
  hubId?: number | null;
  remarks: string;
  updatedBy: string;
}

export interface ShipmentTimeline {
  shipment: Shipment;
  events: TrackingEvent[];
  allowedNextStatuses: ShipmentStatus[];
}

export interface StatusCount {
  status: ShipmentStatus;
  count: number;
}

export interface DashboardSummary {
  totalShipments: number;
  pendingShipments: number;
  inTransitShipments: number;
  deliveredShipments: number;
  delayedShipments: number;
  cancelledShipments: number;
  overdueCount: number;
  statusDistribution: StatusCount[];
  recentShipments: Shipment[];
  upcomingDeliveries: Shipment[];
  overdueShipments: Shipment[];
}

export interface ApiErrorResponse {
  timestamp?: string;
  status?: number;
  error?: string;
  message?: string;
  path?: string;
  fieldErrors?: Record<string, string>;
}

# REST API Documentation

**Base URL:** `http://localhost:8080/api`  
**Content-Type:** `application/json`  
**Postman Collection:** [Logistics_API_Postman_Collection.json](Logistics_API_Postman_Collection.json)

---

## 1. Error Response Format

All validation, conflict, and business-rule errors return a structured JSON payload (`ApiErrorResponse`):

```json
{
  "timestamp": "2026-12-12T19:20:03.123",
  "status": 409,
  "error": "Conflict",
  "message": "Cannot delete shipment 'TRK-2026-757915' because it already has tracking history. Cancel the shipment instead to preserve audit trail.",
  "path": "/api/shipments/10",
  "fieldErrors": null
}
```

---

## 2. Customers (`/api/customers`)

| Method | Endpoint | Description | Query / Body | Success Status |
|---|---|---|---|---|
| `GET` | `/api/customers` | List or search customers | Optional `?search=` | `200 OK` |
| `GET` | `/api/customers/{id}` | Get customer by ID | Path `id` | `200 OK` |
| `POST` | `/api/customers` | Register customer | `CustomerRequest` JSON | `201 Created` |
| `PUT` | `/api/customers/{id}` | Update customer | `CustomerRequest` JSON | `200 OK` |
| `DELETE` | `/api/customers/{id}` | Delete customer (blocked with `409` if shipments exist) | Path `id` | `204 No Content` |

---

## 3. Drivers (`/api/drivers`)

| Method | Endpoint | Description | Query / Body | Success Status |
|---|---|---|---|---|
| `GET` | `/api/drivers` | List or filter drivers | Optional `?search=`, `?availability=` | `200 OK` |
| `GET` | `/api/drivers/{id}` | Get driver by ID | Path `id` | `200 OK` |
| `POST` | `/api/drivers` | Register driver | `DriverRequest` JSON | `201 Created` |
| `PUT` | `/api/drivers/{id}` | Update driver | `DriverRequest` JSON | `200 OK` |
| `PATCH` | `/api/drivers/{id}/availability` | Update driver availability | `{ "availabilityStatus": "ON_DUTY" }` | `200 OK` |
| `DELETE` | `/api/drivers/{id}` | Delete driver (blocked with `409` if assigned to shipments) | Path `id` | `204 No Content` |

---

## 4. Hubs (`/api/hubs`)

| Method | Endpoint | Description | Query / Body | Success Status |
|---|---|---|---|---|
| `GET` | `/api/hubs` | List or search hubs | Optional `?search=` | `200 OK` |
| `GET` | `/api/hubs/{id}` | Get hub by ID | Path `id` | `200 OK` |
| `POST` | `/api/hubs` | Create logistics hub | `HubRequest` JSON | `201 Created` |
| `PUT` | `/api/hubs/{id}` | Update logistics hub | `HubRequest` JSON | `200 OK` |
| `DELETE` | `/api/hubs/{id}` | Delete hub (blocked with `409` if referenced) | Path `id` | `204 No Content` |

---

## 5. Shipments (`/api/shipments`)

| Method | Endpoint | Description | Query / Body | Success Status |
|---|---|---|---|---|
| `GET` | `/api/shipments` | List/filter shipments | Optional `?search=`, `?status=`, `?hubId=`, `?driverId=` | `200 OK` |
| `GET` | `/api/shipments/generate-tracking-number` | Generate unique tracking number (`TRK-YYYY-XXXXXX`) | — | `200 OK` |
| `GET` | `/api/shipments/{id}` | Get shipment details | Path `id` | `200 OK` |
| `GET` | `/api/shipments/{trackingNumber}/timeline` | Get shipment + chronological tracking events + allowed next statuses | Path `trackingNumber` | `200 OK` |
| `POST` | `/api/shipments` | Create shipment (auto-creates initial `REGISTERED` tracking event) | `ShipmentRequest` JSON | `201 Created` |
| `PUT` | `/api/shipments/{id}` | Update shipment, reassign driver, or transition status | `ShipmentRequest` JSON | `200 OK` |
| `DELETE` | `/api/shipments/{id}` | Delete shipment (blocked with `409` when tracking history exists) | Path `id` | `204 No Content` |

---

## 6. Tracking Events (`/api/tracking-events`)

| Method | Endpoint | Description | Query / Body | Success Status |
|---|---|---|---|---|
| `GET` | `/api/tracking-events` | List tracking events | Optional `?shipmentId=` or `?trackingNumber=` | `200 OK` |
| `POST` | `/api/tracking-events` | Append chronological tracking event & sync shipment status | `TrackingEventRequest` JSON | `201 Created` |

### Valid Shipment Status Transitions (`ShipmentStatusValidator`)

- `REGISTERED` → `PICKED_UP`, `DELAYED`, `CANCELLED`
- `PICKED_UP` → `IN_TRANSIT`, `DELAYED`, `CANCELLED`
- `IN_TRANSIT` → `OUT_FOR_DELIVERY`, `DELAYED`, `CANCELLED`
- `OUT_FOR_DELIVERY` → `DELIVERED`, `DELAYED`, `CANCELLED`
- `DELAYED` → `PICKED_UP`, `IN_TRANSIT`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`
- `DELIVERED` → *(Terminal — no further transitions)*
- `CANCELLED` → *(Terminal — no further transitions)*

---

## 7. Dashboard (`/api/dashboard`)

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| `GET` | `/api/dashboard/summary` | Full KPI counts, status distribution, recent, upcoming, and overdue shipments | `200 OK` |
| `GET` | `/api/dashboard/status-distribution` | Shipment counts grouped by `ShipmentStatus` | `200 OK` |
| `GET` | `/api/dashboard/recent-shipments` | Most recent 8 shipments | `200 OK` |
| `GET` | `/api/dashboard/upcoming-deliveries` | Upcoming non-delivered/non-cancelled deliveries | `200 OK` |
| `GET` | `/api/dashboard/overdue-shipments` | Active shipments past `expected_delivery_date` (`DELIVERED` & `CANCELLED` excluded) | `200 OK` |

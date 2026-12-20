# Database Documentation — `logistics_db`

**DBMS:** MySQL Community Server `8.0.46`  
**Storage Engine:** `InnoDB`  
**Character Set / Collation:** `utf8mb4` / `utf8mb4_unicode_ci`  
**Schema Script:** [schema.sql](schema.sql)  
**Seed Script:** [sample-data.sql](sample-data.sql)  
**ER Diagram:** [ER_DIAGRAM.svg](ER_DIAGRAM.svg) | [ER_DIAGRAM.md](ER_DIAGRAM.md)

---

## 1. Tables & Column Specifications

### A. `customers`
| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `customer_id` | `BIGINT` | `PRIMARY KEY`, `AUTO_INCREMENT` | Surrogate primary key |
| `customer_code` | `VARCHAR(30)` | `NOT NULL`, `UNIQUE` (`uk_customers_code`) | Business customer identifier (e.g. `CUST-1001`) |
| `name` | `VARCHAR(120)` | `NOT NULL`, `INDEX` (`idx_customers_name`) | Individual or organization name |
| `phone` | `VARCHAR(25)` | `NOT NULL` | Contact telephone |
| `email` | `VARCHAR(120)` | `NOT NULL`, `INDEX` (`idx_customers_email`) | Contact email |
| `customer_type` | `VARCHAR(30)` | `NOT NULL`, `INDEX` (`idx_customers_type`) | `INDIVIDUAL`, `CORPORATE`, `ECOMMERCE`, `ENTERPRISE` |

### B. `drivers`
| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `driver_id` | `BIGINT` | `PRIMARY KEY`, `AUTO_INCREMENT` | Surrogate primary key |
| `driver_code` | `VARCHAR(30)` | `NOT NULL`, `UNIQUE` (`uk_drivers_code`) | Business driver identifier (e.g. `DRV-2001`) |
| `full_name` | `VARCHAR(120)` | `NOT NULL`, `INDEX` (`idx_drivers_name`) | Driver full name |
| `phone` | `VARCHAR(25)` | `NOT NULL` | Contact phone |
| `licence_number` | `VARCHAR(50)` | `NOT NULL`, `UNIQUE` (`uk_drivers_licence`) | Unique driving licence number |
| `availability_status` | `VARCHAR(30)` | `NOT NULL`, `INDEX` (`idx_drivers_availability`) | `AVAILABLE`, `ON_DUTY`, `ON_LEAVE`, `INACTIVE` |

### C. `hubs`
| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `hub_id` | `BIGINT` | `PRIMARY KEY`, `AUTO_INCREMENT` | Surrogate primary key |
| `hub_code` | `VARCHAR(30)` | `NOT NULL`, `UNIQUE` (`uk_hubs_code`) | Hub identifier (e.g. `HUB-BLR`) |
| `hub_name` | `VARCHAR(120)` | `NOT NULL`, `INDEX` (`idx_hubs_name`) | Facility name |
| `city` | `VARCHAR(80)` | `NOT NULL`, `INDEX` (`idx_hubs_city`) | Hub city |
| `address` | `VARCHAR(255)` | `NOT NULL` | Street address |
| `contact_number` | `VARCHAR(25)` | `NOT NULL` | Operations desk phone |

### D. `shipments`
| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `shipment_id` | `BIGINT` | `PRIMARY KEY`, `AUTO_INCREMENT` | Surrogate primary key |
| `tracking_number` | `VARCHAR(40)` | `NOT NULL`, `UNIQUE` (`uk_shipments_tracking_number`) | Unique shipment tracking code |
| `customer_id` | `BIGINT` | `NOT NULL`, `FK` → `customers(customer_id)` | Owner customer |
| `driver_id` | `BIGINT` | `NULLABLE`, `FK` → `drivers(driver_id)` | Optional assigned driver |
| `origin_hub_id` | `BIGINT` | `NOT NULL`, `FK` → `hubs(hub_id)` | Originating dispatch hub |
| `destination_address` | `VARCHAR(255)` | `NOT NULL` | Delivery street address |
| `destination_city` | `VARCHAR(80)` | `NOT NULL`, `INDEX` (`idx_shipments_dest_city`) | Destination city |
| `created_date` | `DATE` | `NOT NULL`, `INDEX` (`idx_shipments_created_date`) | Booking creation date |
| `expected_delivery_date` | `DATE` | `NOT NULL`, `INDEX` (`idx_shipments_expected_date`) | Target delivery date |
| `shipment_status` | `VARCHAR(30)` | `NOT NULL`, `INDEX` (`idx_shipments_status`) | Synchronized with latest tracking event |
| `weight` | `DECIMAL(10,2)` | `NOT NULL`, `CHECK (weight > 0)` | Consignment weight in kg |

### E. `tracking_events`
| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `event_id` | `BIGINT` | `PRIMARY KEY`, `AUTO_INCREMENT` | Surrogate primary key |
| `shipment_id` | `BIGINT` | `NOT NULL`, `FK` → `shipments(shipment_id)` | Associated shipment |
| `event_date_time` | `DATETIME` | `NOT NULL` | Timestamp of operational checkpoint |
| `event_status` | `VARCHAR(30)` | `NOT NULL`, `INDEX` (`idx_tracking_events_status`) | Status recorded at event |
| `hub_id` | `BIGINT` | `NULLABLE`, `FK` → `hubs(hub_id)` | Hub where scan occurred (if applicable) |
| `remarks` | `VARCHAR(500)` | `NOT NULL` | Audit note / checkpoint remarks |
| `updated_by` | `VARCHAR(100)` | `NOT NULL` | Operator or driver who logged event |

Composite Index: `idx_tracking_events_shipment_time (shipment_id, event_date_time)` for fast chronological timeline retrieval.

---

## 2. Foreign Key Relationships

| Constraint Name | Child Table | Column | Parent Table | Referenced Column | Delete / Update Rule |
|---|---|---|---|---|---|
| `fk_shipments_customer` | `shipments` | `customer_id` | `customers` | `customer_id` | `ON DELETE RESTRICT`, `ON UPDATE CASCADE` |
| `fk_shipments_driver` | `shipments` | `driver_id` | `drivers` | `driver_id` | `ON DELETE RESTRICT`, `ON UPDATE CASCADE` |
| `fk_shipments_origin_hub` | `shipments` | `origin_hub_id` | `hubs` | `hub_id` | `ON DELETE RESTRICT`, `ON UPDATE CASCADE` |
| `fk_tracking_events_shipment` | `tracking_events` | `shipment_id` | `shipments` | `shipment_id` | `ON DELETE RESTRICT`, `ON UPDATE CASCADE` |
| `fk_tracking_events_hub` | `tracking_events` | `hub_id` | `hubs` | `hub_id` | `ON DELETE RESTRICT`, `ON UPDATE CASCADE` |

---

## 3. Data Integrity & Persistence Verification

- `spring.jpa.hibernate.ddl-auto=validate` enforces strict 1:1 schema verification on application startup.
- `ON DELETE RESTRICT` prevents accidental orphan deletion of referenced customers, drivers, hubs, or shipments with tracking history.
- Sample data in `sample-data.sql` seeds 5 customers, 5 drivers, 5 hubs, 8 shipments across all statuses, and 24 chronological tracking events.

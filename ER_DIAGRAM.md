# Entity-Relationship Diagram — `logistics_db`

```mermaid
erDiagram
    CUSTOMERS ||--o{ SHIPMENTS : "places (1:N)"
    DRIVERS ||--o{ SHIPMENTS : "assigned_to (1:N, optional)"
    HUBS ||--o{ SHIPMENTS : "originates_from (1:N)"
    SHIPMENTS ||--o{ TRACKING_EVENTS : "records (1:N)"
    HUBS ||--o{ TRACKING_EVENTS : "logged_at (1:N, optional)"

    CUSTOMERS {
        BIGINT customer_id PK
        VARCHAR customer_code UK
        VARCHAR name
        VARCHAR phone
        VARCHAR email
        VARCHAR customer_type
    }

    DRIVERS {
        BIGINT driver_id PK
        VARCHAR driver_code UK
        VARCHAR full_name
        VARCHAR phone
        VARCHAR licence_number UK
        VARCHAR availability_status
    }

    HUBS {
        BIGINT hub_id PK
        VARCHAR hub_code UK
        VARCHAR hub_name
        VARCHAR city
        VARCHAR address
        VARCHAR contact_number
    }

    SHIPMENTS {
        BIGINT shipment_id PK
        VARCHAR tracking_number UK
        BIGINT customer_id FK
        BIGINT driver_id FK "NULLABLE"
        BIGINT origin_hub_id FK
        VARCHAR destination_address
        VARCHAR destination_city
        DATE created_date
        DATE expected_delivery_date
        VARCHAR shipment_status
        DECIMAL weight
    }

    TRACKING_EVENTS {
        BIGINT event_id PK
        BIGINT shipment_id FK
        DATETIME event_date_time
        VARCHAR event_status
        BIGINT hub_id FK "NULLABLE"
        VARCHAR remarks
        VARCHAR updated_by
    }
```

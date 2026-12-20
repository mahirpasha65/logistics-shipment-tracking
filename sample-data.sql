-- ============================================================================
-- Logistics Shipment and Delivery Tracking System
-- Realistic Sample Seed Data for Demonstration & Testing
-- ============================================================================

USE logistics_db;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE tracking_events;
TRUNCATE TABLE shipments;
TRUNCATE TABLE hubs;
TRUNCATE TABLE drivers;
TRUNCATE TABLE customers;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- Customers (5 records)
-- ----------------------------------------------------------------------------
INSERT INTO customers (customer_id, customer_code, name, phone, email, customer_type) VALUES
(1, 'CUST-1001', 'Apex Electronics Pvt Ltd', '+91-9845011223', 'dispatch@apexelectronics.in', 'CORPORATE'),
(2, 'CUST-1002', 'Meera Krishnan', '+91-9880122334', 'meera.krishnan@example.com', 'INDIVIDUAL'),
(3, 'CUST-1003', 'UrbanKart Retail Solutions', '+91-9900233445', 'logistics@urbankart.in', 'ECOMMERCE'),
(4, 'CUST-1004', 'MedCore Diagnostics', '+91-9740344556', 'supply@medcoredx.com', 'CORPORATE'),
(5, 'CUST-1005', 'Rohan Deshmukh', '+91-9820455667', 'rohan.deshmukh@example.com', 'INDIVIDUAL');

-- ----------------------------------------------------------------------------
-- Drivers (5 records)
-- ----------------------------------------------------------------------------
INSERT INTO drivers (driver_id, driver_code, full_name, phone, licence_number, availability_status) VALUES
(1, 'DRV-2001', 'Arjun Nair', '+91-9845110011', 'KA01-20210045123', 'ON_DUTY'),
(2, 'DRV-2002', 'Vikram Singh', '+91-9811220022', 'DL04-20190088231', 'ON_DUTY'),
(3, 'DRV-2003', 'Karthik Reddy', '+91-9701330033', 'TS09-20200033412', 'AVAILABLE'),
(4, 'DRV-2004', 'Suresh Patil', '+91-9822440044', 'MH12-20180071904', 'AVAILABLE'),
(5, 'DRV-2005', 'Imran Sheikh', '+91-9830550055', 'WB02-20220019283', 'ON_LEAVE');

-- ----------------------------------------------------------------------------
-- Hubs (5 records)
-- ----------------------------------------------------------------------------
INSERT INTO hubs (hub_id, hub_code, hub_name, city, address, contact_number) VALUES
(1, 'HUB-BLR', 'Bengaluru Central Sortation Hub', 'Bengaluru', 'Plot 42, Peenya Industrial Area Phase II, Bengaluru 560058', '+91-80-28391001'),
(2, 'HUB-MUM', 'Mumbai Western Gateway Hub', 'Mumbai', 'Unit 14, Andheri Logistics Park, Saki Naka, Mumbai 400072', '+91-22-28571002'),
(3, 'HUB-DEL', 'Delhi NCR Regional Distribution Center', 'New Delhi', 'Block C, Rangpuri Freight Terminal, NH-8, New Delhi 110037', '+91-11-26131003'),
(4, 'HUB-HYD', 'Hyderabad Deccan Transit Hub', 'Hyderabad', 'Survey 88, Shamshabad Cargo Zone, Hyderabad 501218', '+91-40-24001004'),
(5, 'HUB-CHN', 'Chennai Port Logistics Hub', 'Chennai', 'No. 19, Ambattur Freight Corridor, Chennai 600058', '+91-44-26251005');

-- ----------------------------------------------------------------------------
-- Shipments (8 records covering all statuses, upcoming & overdue deliveries)
-- Dates are relative to CURRENT_DATE so dashboard metrics stay realistic.
-- ----------------------------------------------------------------------------
INSERT INTO shipments (
    shipment_id, tracking_number, customer_id, driver_id, origin_hub_id,
    destination_address, destination_city, created_date, expected_delivery_date,
    shipment_status, weight
) VALUES
(1, 'TRK-2026-100001', 1, 1, 1, '18 MG Road, Indiranagar Stage 2', 'Bengaluru',
 DATE_SUB(CURDATE(), INTERVAL 6 DAY), DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'DELIVERED', 12.50),

(2, 'TRK-2026-100002', 3, 2, 2, '402 Linking Road, Bandra West', 'Mumbai',
 DATE_SUB(CURDATE(), INTERVAL 3 DAY), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'IN_TRANSIT', 24.80),

(3, 'TRK-2026-100003', 4, 1, 1, '77 Jubilee Hills Road No. 36', 'Hyderabad',
 DATE_SUB(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'OUT_FOR_DELIVERY', 6.40),

(4, 'TRK-2026-100004', 2, NULL, 3, '221 Sector 18, Noida', 'Noida',
 CURDATE(), DATE_ADD(CURDATE(), INTERVAL 4 DAY), 'REGISTERED', 3.25),

(5, 'TRK-2026-100005', 1, 2, 3, '55 Park Street, Taltala', 'Kolkata',
 DATE_SUB(CURDATE(), INTERVAL 7 DAY), DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'DELAYED', 18.00),

(6, 'TRK-2026-100006', 3, 3, 4, '91 Anna Salai, Teynampet', 'Chennai',
 DATE_SUB(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 'PICKED_UP', 9.75),

(7, 'TRK-2026-100007', 5, 4, 2, '104 Koregaon Park Lane 5', 'Pune',
 DATE_SUB(CURDATE(), INTERVAL 5 DAY), DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'IN_TRANSIT', 4.60),

(8, 'TRK-2026-100008', 4, NULL, 5, '12 Residency Road, Ashok Nagar', 'Bengaluru',
 DATE_SUB(CURDATE(), INTERVAL 4 DAY), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'CANCELLED', 7.10);

-- ----------------------------------------------------------------------------
-- Tracking Events (Chronological append-only history synced with shipment_status)
-- ----------------------------------------------------------------------------
INSERT INTO tracking_events (
    event_id, shipment_id, event_date_time, event_status, hub_id, remarks, updated_by
) VALUES
-- Shipment 1: REGISTERED -> PICKED_UP -> IN_TRANSIT -> OUT_FOR_DELIVERY -> DELIVERED
(1, 1, DATE_SUB(NOW(), INTERVAL 6 DAY), 'REGISTERED', 1, 'Shipment booking created and waybill generated.', 'system-intake'),
(2, 1, DATE_SUB(NOW(), INTERVAL 5 DAY), 'PICKED_UP', 1, 'Parcel collected from Apex Electronics warehouse.', 'Arjun Nair'),
(3, 1, DATE_SUB(NOW(), INTERVAL 4 DAY), 'IN_TRANSIT', 1, 'Sorted at Bengaluru Central Hub and dispatched.', 'BLR-Ops-Desk'),
(4, 1, DATE_SUB(NOW(), INTERVAL 3 DAY), 'OUT_FOR_DELIVERY', 1, 'Loaded onto local delivery van KA-01-MG-4421.', 'Arjun Nair'),
(5, 1, DATE_SUB(NOW(), INTERVAL 2 DAY), 'DELIVERED', 1, 'Delivered to reception and signed by security.', 'Arjun Nair'),

-- Shipment 2: REGISTERED -> PICKED_UP -> IN_TRANSIT
(6, 2, DATE_SUB(NOW(), INTERVAL 3 DAY), 'REGISTERED', 2, 'E-commerce bulk consignment registered.', 'system-intake'),
(7, 2, DATE_SUB(NOW(), INTERVAL 2 DAY), 'PICKED_UP', 2, 'Picked up from UrbanKart fulfillment dock.', 'Vikram Singh'),
(8, 2, DATE_SUB(NOW(), INTERVAL 1 DAY), 'IN_TRANSIT', 2, 'Cleared Mumbai Western Gateway sortation line.', 'MUM-Ops-Desk'),

-- Shipment 3: REGISTERED -> PICKED_UP -> IN_TRANSIT -> OUT_FOR_DELIVERY
(9, 3, DATE_SUB(NOW(), INTERVAL 2 DAY), 'REGISTERED', 1, 'Temperature-sensitive diagnostic kit registered.', 'system-intake'),
(10, 3, DATE_SUB(NOW(), INTERVAL 36 HOUR), 'PICKED_UP', 1, 'Collected from MedCore Diagnostics.', 'Arjun Nair'),
(11, 3, DATE_SUB(NOW(), INTERVAL 18 HOUR), 'IN_TRANSIT', 4, 'Arrived at Hyderabad Deccan Transit Hub.', 'HYD-Ops-Desk'),
(12, 3, DATE_SUB(NOW(), INTERVAL 4 HOUR), 'OUT_FOR_DELIVERY', 4, 'Out for final-mile delivery in Jubilee Hills.', 'Arjun Nair'),

-- Shipment 4: REGISTERED
(13, 4, NOW(), 'REGISTERED', 3, 'Shipment registered at Delhi NCR Hub; awaiting driver assignment.', 'system-intake'),

-- Shipment 5: REGISTERED -> PICKED_UP -> IN_TRANSIT -> DELAYED
(14, 5, DATE_SUB(NOW(), INTERVAL 7 DAY), 'REGISTERED', 3, 'Priority freight order registered.', 'system-intake'),
(15, 5, DATE_SUB(NOW(), INTERVAL 6 DAY), 'PICKED_UP', 3, 'Picked up by line-haul carrier.', 'Vikram Singh'),
(16, 5, DATE_SUB(NOW(), INTERVAL 4 DAY), 'IN_TRANSIT', 3, 'Departed Delhi NCR Regional Distribution Center.', 'DEL-Ops-Desk'),
(17, 5, DATE_SUB(NOW(), INTERVAL 1 DAY), 'DELAYED', 3, 'Delayed due to highway weather diversion near Kanpur.', 'Control-Tower'),

-- Shipment 6: REGISTERED -> PICKED_UP
(18, 6, DATE_SUB(NOW(), INTERVAL 1 DAY), 'REGISTERED', 4, 'Order manifested for Chennai corridor.', 'system-intake'),
(19, 6, DATE_SUB(NOW(), INTERVAL 12 HOUR), 'PICKED_UP', 4, 'Collected and scanned into transit container.', 'Karthik Reddy'),

-- Shipment 7: REGISTERED -> PICKED_UP -> IN_TRANSIT (currently overdue!)
(20, 7, DATE_SUB(NOW(), INTERVAL 5 DAY), 'REGISTERED', 2, 'Individual parcel registered at Mumbai Hub.', 'system-intake'),
(21, 7, DATE_SUB(NOW(), INTERVAL 4 DAY), 'PICKED_UP', 2, 'Picked up from customer drop-off counter.', 'Suresh Patil'),
(22, 7, DATE_SUB(NOW(), INTERVAL 2 DAY), 'IN_TRANSIT', 2, 'In transit along Mumbai-Pune expressway.', 'MUM-Ops-Desk'),

-- Shipment 8: REGISTERED -> CANCELLED
(23, 8, DATE_SUB(NOW(), INTERVAL 4 DAY), 'REGISTERED', 5, 'Shipment created at Chennai Port Hub.', 'system-intake'),
(24, 8, DATE_SUB(NOW(), INTERVAL 3 DAY), 'CANCELLED', 5, 'Cancelled by customer prior to dispatch.', 'CHN-Ops-Desk');

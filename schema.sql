-- ============================================================================
-- Logistics Shipment and Delivery Tracking System
-- MySQL Database Schema (InnoDB, UTF8MB4)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS logistics_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE logistics_db;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS tracking_events;
DROP TABLE IF EXISTS shipments;
DROP TABLE IF EXISTS hubs;
DROP TABLE IF EXISTS drivers;
DROP TABLE IF EXISTS customers;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. Customers
-- ----------------------------------------------------------------------------
CREATE TABLE customers (
    customer_id BIGINT NOT NULL AUTO_INCREMENT,
    customer_code VARCHAR(30) NOT NULL,
    name VARCHAR(120) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    email VARCHAR(120) NOT NULL,
    customer_type VARCHAR(30) NOT NULL,
    PRIMARY KEY (customer_id),
    CONSTRAINT uk_customers_code UNIQUE (customer_code),
    INDEX idx_customers_name (name),
    INDEX idx_customers_email (email),
    INDEX idx_customers_type (customer_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. Drivers
-- ----------------------------------------------------------------------------
CREATE TABLE drivers (
    driver_id BIGINT NOT NULL AUTO_INCREMENT,
    driver_code VARCHAR(30) NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    licence_number VARCHAR(50) NOT NULL,
    availability_status VARCHAR(30) NOT NULL,
    PRIMARY KEY (driver_id),
    CONSTRAINT uk_drivers_code UNIQUE (driver_code),
    CONSTRAINT uk_drivers_licence UNIQUE (licence_number),
    INDEX idx_drivers_name (full_name),
    INDEX idx_drivers_availability (availability_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. Hubs
-- ----------------------------------------------------------------------------
CREATE TABLE hubs (
    hub_id BIGINT NOT NULL AUTO_INCREMENT,
    hub_code VARCHAR(30) NOT NULL,
    hub_name VARCHAR(120) NOT NULL,
    city VARCHAR(80) NOT NULL,
    address VARCHAR(255) NOT NULL,
    contact_number VARCHAR(25) NOT NULL,
    PRIMARY KEY (hub_id),
    CONSTRAINT uk_hubs_code UNIQUE (hub_code),
    INDEX idx_hubs_city (city),
    INDEX idx_hubs_name (hub_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. Shipments
-- ----------------------------------------------------------------------------
CREATE TABLE shipments (
    shipment_id BIGINT NOT NULL AUTO_INCREMENT,
    tracking_number VARCHAR(40) NOT NULL,
    customer_id BIGINT NOT NULL,
    driver_id BIGINT NULL,
    origin_hub_id BIGINT NOT NULL,
    destination_address VARCHAR(255) NOT NULL,
    destination_city VARCHAR(80) NOT NULL,
    created_date DATE NOT NULL,
    expected_delivery_date DATE NOT NULL,
    shipment_status VARCHAR(30) NOT NULL,
    weight DECIMAL(10, 2) NOT NULL,
    PRIMARY KEY (shipment_id),
    CONSTRAINT uk_shipments_tracking_number UNIQUE (tracking_number),
    CONSTRAINT chk_shipments_weight CHECK (weight > 0),
    CONSTRAINT fk_shipments_customer
        FOREIGN KEY (customer_id) REFERENCES customers (customer_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_shipments_driver
        FOREIGN KEY (driver_id) REFERENCES drivers (driver_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_shipments_origin_hub
        FOREIGN KEY (origin_hub_id) REFERENCES hubs (hub_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_shipments_status (shipment_status),
    INDEX idx_shipments_expected_date (expected_delivery_date),
    INDEX idx_shipments_created_date (created_date),
    INDEX idx_shipments_dest_city (destination_city),
    INDEX idx_shipments_customer (customer_id),
    INDEX idx_shipments_driver (driver_id),
    INDEX idx_shipments_origin_hub (origin_hub_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. Tracking Events (Append-only operational history)
-- ----------------------------------------------------------------------------
CREATE TABLE tracking_events (
    event_id BIGINT NOT NULL AUTO_INCREMENT,
    shipment_id BIGINT NOT NULL,
    event_date_time DATETIME NOT NULL,
    event_status VARCHAR(30) NOT NULL,
    hub_id BIGINT NULL,
    remarks VARCHAR(500) NOT NULL,
    updated_by VARCHAR(100) NOT NULL,
    PRIMARY KEY (event_id),
    CONSTRAINT fk_tracking_events_shipment
        FOREIGN KEY (shipment_id) REFERENCES shipments (shipment_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_tracking_events_hub
        FOREIGN KEY (hub_id) REFERENCES hubs (hub_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_tracking_events_shipment_time (shipment_id, event_date_time),
    INDEX idx_tracking_events_status (event_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

# Logistics Shipment and Delivery Tracking System

A full-stack enterprise logistics management web application built with **Angular 22**, **Spring Boot 3.5.16 (Java 21)**, and **MySQL 8.0**, designed to manage customers, drivers, logistics hubs, shipments, and append-only chronological tracking histories.

---

## Key Features

- **Operations Dashboard:** Real-time KPI summary (Total, Pending, In Transit, Delivered, Delayed, and Overdue shipments), live status distribution chart, recent shipments, upcoming deliveries, and overdue alerts sourced directly from MySQL.
- **Customer Management:** Full CRUD with search by code, name, email, or phone, Reactive Forms validation, and foreign-key deletion protection.
- **Driver Management:** Full CRUD, availability filtering (`AVAILABLE`, `ON_DUTY`, `ON_LEAVE`, `INACTIVE`), and one-click availability status updates.
- **Hub Management:** Full CRUD and search across regional sortation hubs and distribution gateways.
- **Shipment Management:** Create/edit shipments, auto-generate unique tracking numbers (`TRK-YYYY-XXXXXX`), assign/reassign drivers, validate expected delivery dates, filter by status/hub/driver, cancel shipments safely, and enforce Rule 11 deletion protection for shipments with tracking history.
- **Shipment Tracking & Timeline:** Lookup by tracking number, inspect full shipment metadata + chronological event timeline, and append validated tracking events (`REGISTERED` → `PICKED_UP` → `IN_TRANSIT` → `OUT_FOR_DELIVERY` → `DELIVERED`, plus `DELAYED` / `CANCELLED` paths).

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Angular 22.3.1, TypeScript, HTML5, CSS3, Bootstrap 5.3.9, Bootstrap Icons 1.13.2, Angular Router, HttpClient, Reactive Forms |
| **Backend** | Java 21 LTS (Temurin 21.0.13.1), Spring Boot 3.5.16, Spring Web, Spring Data JPA, Hibernate 6, Bean Validation, Maven 3.9.16 |
| **Database** | MySQL Server 8.0.46 (InnoDB), MySQL Connector/J, MySQL Workbench 8.0 |
| **Testing & Tooling** | JUnit 5 + Spring MockMvc, Vitest (Angular), Postman 12.40.4, Newman CLI 6.2.3, Git 2.53.0, VS Code 1.150.0 |

---

## Prerequisites

- **Java JDK 21 LTS** (`JAVA_HOME` configured)
- **Apache Maven 3.9+** (`MAVEN_HOME` configured)
- **Node.js 22+ / 26 LTS** & **npm**
- **Angular CLI 22.x** (`npm install -g @angular/cli`)
- **MySQL Server 8.0** running on `localhost:3306`

---

## Project Structure

```text
d:\skill lab project\
├── backend\                             # Spring Boot REST API (Maven + Java 21)
│   ├── pom.xml
│   ├── .env.example                     # Sample environment variable template
│   ├── run-backend.ps1                  # Helper script loading .env and starting Spring Boot
│   └── src\main\java\com\logistics\tracking\
│       ├── config\                      # CORS configuration
│       ├── controller\                  # REST controllers
│       ├── dto\                         # Request & response DTO records
│       ├── entity\                      # JPA entities & enums
│       ├── exception\                   # Centralised @RestControllerAdvice & exceptions
│       ├── repository\                  # Spring Data JPA repositories
│       ├── service\                     # Transactional business services & DTO mapper
│       └── validation\                  # Status transition & date validators
├── frontend\                            # Angular 22 SPA
│   ├── angular.json
│   └── src\app\
│       ├── models\                      # TypeScript interfaces
│       ├── services\                    # HttpClient API services & toast service
│       ├── shared\                      # StatusBadge, ConfirmDialog, ToastContainer
│       └── pages\                       # Dashboard, Shipments, Tracking, Customers, Drivers, Hubs
├── project-evidence\                    # Installation logs, terminal evidence, and screenshots
├── schema.sql                           # MySQL DDL (logistics_db)
├── sample-data.sql                      # Realistic seed records
├── ER_DIAGRAM.svg                       # Entity-Relationship Diagram (vector graphic)
├── ER_DIAGRAM.md                        # Mermaid ER Diagram
├── Logistics_API_Postman_Collection.json
├── INSTALLATION_REPORT.md
├── DATABASE_DOCUMENTATION.md
├── API_DOCUMENTATION.md
└── TESTING_REPORT.md
```

---

## Database Setup

1. Ensure MySQL Server 8.0 (`MySQL80`) is running on port `3306`.
2. Execute `schema.sql` and `sample-data.sql`:
   ```powershell
   mysql -u root -p < schema.sql
   mysql -u root -p < sample-data.sql
   ```
3. Configure database credentials securely (never commit real passwords):
   ```powershell
   Copy-Item backend\.env.example backend\.env
   # Edit backend\.env and set MYSQL_PASSWORD=<your-mysql-password>
   ```

---

## Running the Application

### 1. Start the Backend (Spring Boot on `http://localhost:8080`)

```powershell
cd "d:\skill lab project\backend"
.\run-backend.ps1
```
*(Or set `MYSQL_PASSWORD` in your environment and run `mvn spring-boot:run`.)*

### 2. Start the Frontend (Angular on `http://localhost:4200`)

```powershell
cd "d:\skill lab project\frontend"
ng.cmd serve --port 4200
```
Open `http://localhost:4200` in your browser.

---

## API Overview

- **Customers:** `GET /api/customers`, `GET /api/customers/{id}`, `POST /api/customers`, `PUT /api/customers/{id}`, `DELETE /api/customers/{id}`
- **Drivers:** `GET /api/drivers`, `GET /api/drivers/{id}`, `POST /api/drivers`, `PUT /api/drivers/{id}`, `PATCH /api/drivers/{id}/availability`, `DELETE /api/drivers/{id}`
- **Hubs:** `GET /api/hubs`, `GET /api/hubs/{id}`, `POST /api/hubs`, `PUT /api/hubs/{id}`, `DELETE /api/hubs/{id}`
- **Shipments:** `GET /api/shipments`, `GET /api/shipments/{id}`, `GET /api/shipments/generate-tracking-number`, `POST /api/shipments`, `PUT /api/shipments/{id}`, `DELETE /api/shipments/{id}`, `GET /api/shipments/{trackingNumber}/timeline`
- **Tracking Events:** `GET /api/tracking-events`, `POST /api/tracking-events`
- **Dashboard:** `GET /api/dashboard/summary`, `GET /api/dashboard/status-distribution`, `GET /api/dashboard/recent-shipments`, `GET /api/dashboard/upcoming-deliveries`, `GET /api/dashboard/overdue-shipments`

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for full request/response contracts and validation rules.

---

## Testing the Application

1. **Backend Integration Tests (against MySQL):**
   ```powershell
   cd "d:\skill lab project\backend"
   # Ensure MYSQL_PASSWORD is set or loaded from .env
   mvn test
   ```
2. **Frontend Unit Tests:**
   ```powershell
   cd "d:\skill lab project\frontend"
   ng.cmd test --watch=false
   ```
3. **Postman / Newman API Suite (with backend running):**
   ```powershell
   cd "d:\skill lab project"
   newman.cmd run Logistics_API_Postman_Collection.json
   ```

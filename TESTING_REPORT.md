# Testing & Verification Report

**Project:** Logistics Shipment and Delivery Tracking System  
**Execution Date:** 2026-12-12  

---

## 1. Automated Backend Integration Tests (JUnit 5 + Spring MockMvc + MySQL)

- **Command:** `mvn test` in `backend/` (with `@SpringBootTest`, `@AutoConfigureMockMvc`, `@Transactional` rollback against live `logistics_db` on MySQL 8.0.46)
- **Result:** **4 tests run, 0 failures, 0 errors, 0 skipped** (`BUILD SUCCESS`)
- **Log:** [01-maven-test.txt](project-evidence/terminal/07-build-and-testing/01-maven-test.txt)

| Test Case | Coverage | Outcome |
|---|---|---|
| `customerCrudAndDeleteConstraintWork` | Customer create (`201`), duplicate code rejection (`409`), update (`200`), permitted delete (`204`), linked customer delete block (`409`) | Passed |
| `driverAndHubCrudAndValidationWork` | Driver create (`201`), availability patch (`200`), delete (`204`), Hub create (`201`), delete (`204`) | Passed |
| `shipmentWorkflowTrackingTimelineAndBusinessRulesWork` | Shipment create (`201`), duplicate tracking rejection (`409`), past delivery date rejection (`400`), invalid transition `REGISTERED` → `DELIVERED` (`400`), valid transition `REGISTERED` → `PICKED_UP` (`201`), chronological timeline verification, Rule 11 delete block (`409`) | Passed |
| `dashboardExcludesDeliveredFromOverdue` | Live dashboard metrics and verification that `DELIVERED` / `CANCELLED` shipments are excluded from `overdueShipments` | Passed |

---

## 2. Automated Frontend Build & Unit Tests (Angular CLI + Vitest)

- **Build Command:** `ng.cmd build --configuration development` → **Succeeded (`2.481s`)**, 0 errors ([02-angular-build.txt](project-evidence/terminal/07-build-and-testing/02-angular-build.txt))
- **Unit Test Command:** `ng.cmd test --watch=false` → **Test Files: 1 passed (1), Tests: 2 passed (2)** ([03-angular-unit-tests.txt](project-evidence/terminal/07-build-and-testing/03-angular-unit-tests.txt))

---

## 3. Postman / Newman CLI API Test Run

- **Collection:** [Logistics_API_Postman_Collection.json](Logistics_API_Postman_Collection.json)
- **Command:** `newman.cmd run "Logistics_API_Postman_Collection.json" --color off`
- **Result:** **28 requests executed, 40 assertions executed, 0 failed** (Total duration: `3.3s`, Avg response time: `53ms`)
- **Log:** [01-newman-api-tests.txt](project-evidence/terminal/06-api-testing/01-newman-api-tests.txt)
- **Verified Behaviors:**
  - Dashboard summary, status distribution, and overdue exclusion (`200 OK`)
  - Customer CRUD + `409 Conflict` when deleting customer `1` with linked shipments
  - Driver create, `PATCH /availability` (`AVAILABLE` → `ON_DUTY`), and delete
  - Hub create, update, and delete
  - Unique tracking number generation (`TRK-2026-757915`)
  - Shipment creation, duplicate tracking rejection (`409`), past expected delivery date rejection (`400`)
  - Driver reassignment (`driverId = 4`, Suresh Patil) via `PUT /api/shipments/{id}`
  - Invalid transition `REGISTERED` → `DELIVERED` rejected (`400`)
  - Valid tracking event progression `REGISTERED` → `PICKED_UP` → `IN_TRANSIT` (`201`) and timeline sync (`3` chronological events)
  - Deletion of shipment with tracking history blocked (`409 Conflict`)

---

## 4. Database Persistence Across Backend Restart

- **Procedure:** Stopped Spring Boot (`PID 10476`), restarted Spring Boot (`PID 20144`), and queried `/api/shipments/TRK-2026-757915/timeline` and `/api/dashboard/summary`.
- **Result:** `TRK-2026-757915` (`IN_TRANSIT`, driver `Suresh Patil`, weight `12.00`, 3 tracking events) and updated dashboard counts (`Total: 9 | Pending: 2 | InTransit: 4 | Delivered: 1 | Delayed: 1 | Overdue: 2`) persisted in MySQL `logistics_db` without loss.
- **Log:** [02-persistence-verification.txt](project-evidence/terminal/08-final-execution/02-persistence-verification.txt)

---

## 5. Browser End-to-End Verification

- **Dashboard (`http://localhost:4200/dashboard`):** Verified live KPI cards, status distribution bars (`OUT FOR DELIVERY`, etc.), upcoming deliveries, recent shipments, and overdue alerts with 0 console errors and 0 failed network requests. ([02-home-dashboard.png](project-evidence/screenshots/02-home-dashboard.png))
- **Create Shipment (`http://localhost:4200/shipments`):** Created shipment `TRK-2026-754911` via the Angular Reactive Form modal, observed green confirmation toast `"Shipment TRK-2026-754911 created."` and newly persisted table row. ([03-create-shipment.png](project-evidence/screenshots/03-create-shipment.png))
- **Remaining Browser Screenshots:** Browser subagent reached its model quota (`429 RESOURCE_EXHAUSTED`) during the Read/List step; remaining UI/Postman/Workbench screenshots are documented for manual capture in the final report.

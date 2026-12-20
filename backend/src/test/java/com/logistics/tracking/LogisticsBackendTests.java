package com.logistics.tracking;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class LogisticsBackendTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void customerCrudAndDeleteConstraintWork() throws Exception {
        String createBody = """
                {
                  "customerCode": "CUST-9901",
                  "name": "Test Freight Corp",
                  "phone": "+91-9811112222",
                  "email": "ops@testfreight.in",
                  "customerType": "CORPORATE"
                }
                """;

        MvcResult created = mockMvc.perform(post("/api/customers")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.customerCode").value("CUST-9901"))
                .andReturn();

        long id = objectMapper.readTree(created.getResponse().getContentAsString()).get("customerId").asLong();

        // Duplicate code rejected
        mockMvc.perform(post("/api/customers")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createBody))
                .andExpect(status().isConflict());

        // Update works
        String updateBody = """
                {
                  "customerCode": "CUST-9901",
                  "name": "Test Freight Updated",
                  "phone": "+91-9811112222",
                  "email": "ops@testfreight.in",
                  "customerType": "ENTERPRISE"
                }
                """;
        mockMvc.perform(put("/api/customers/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updateBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Test Freight Updated"));

        // Permitted deletion on unlinked customer works
        mockMvc.perform(delete("/api/customers/" + id))
                .andExpect(status().isNoContent());

        // Deleting customer #1 (with shipments) is blocked with 409
        mockMvc.perform(delete("/api/customers/1"))
                .andExpect(status().isConflict());
    }

    @Test
    void driverAndHubCrudAndValidationWork() throws Exception {
        String driverBody = """
                {
                  "driverCode": "DRV-9901",
                  "fullName": "Nikhil Verma",
                  "phone": "+91-9822223333",
                  "licenceNumber": "KA05-2026009901",
                  "availabilityStatus": "AVAILABLE"
                }
                """;

        MvcResult driverRes = mockMvc.perform(post("/api/drivers")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(driverBody))
                .andExpect(status().isCreated())
                .andReturn();
        long driverId = objectMapper.readTree(driverRes.getResponse().getContentAsString()).get("driverId").asLong();

        mockMvc.perform(patch("/api/drivers/" + driverId + "/availability")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"availabilityStatus\": \"ON_DUTY\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.availabilityStatus").value("ON_DUTY"));

        mockMvc.perform(delete("/api/drivers/" + driverId))
                .andExpect(status().isNoContent());

        String hubBody = """
                {
                  "hubCode": "HUB-PNQ",
                  "hubName": "Pune Express Hub",
                  "city": "Pune",
                  "address": "Plot 7, Chakan Logistics Park",
                  "contactNumber": "+91-20-27110099"
                }
                """;

        MvcResult hubRes = mockMvc.perform(post("/api/hubs")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(hubBody))
                .andExpect(status().isCreated())
                .andReturn();
        long hubId = objectMapper.readTree(hubRes.getResponse().getContentAsString()).get("hubId").asLong();

        mockMvc.perform(delete("/api/hubs/" + hubId))
                .andExpect(status().isNoContent());
    }

    @Test
    void shipmentWorkflowTrackingTimelineAndBusinessRulesWork() throws Exception {
        String expectedDate = LocalDate.now().plusDays(3).toString();
        String createShipment = """
                {
                  "trackingNumber": "TRK-TEST-88001",
                  "customerId": 1,
                  "driverId": 3,
                  "originHubId": 1,
                  "destinationAddress": "14 Residency Road",
                  "destinationCity": "Chennai",
                  "expectedDeliveryDate": "%s",
                  "weight": 15.75,
                  "remarks": "Fragile test electronics",
                  "updatedBy": "junit-tester"
                }
                """.formatted(expectedDate);

        MvcResult created = mockMvc.perform(post("/api/shipments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createShipment))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.trackingNumber").value("TRK-TEST-88001"))
                .andExpect(jsonPath("$.shipmentStatus").value("REGISTERED"))
                .andReturn();

        long shipmentId = objectMapper.readTree(created.getResponse().getContentAsString()).get("shipmentId").asLong();

        // Duplicate tracking number rejected
        mockMvc.perform(post("/api/shipments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createShipment))
                .andExpect(status().isConflict());

        // Past expected delivery date rejected
        String pastDateShipment = """
                {
                  "customerId": 1,
                  "originHubId": 1,
                  "destinationAddress": "14 Residency Road",
                  "destinationCity": "Chennai",
                  "expectedDeliveryDate": "%s",
                  "weight": 5.00
                }
                """.formatted(LocalDate.now().minusDays(2));

        mockMvc.perform(post("/api/shipments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(pastDateShipment))
                .andExpect(status().isBadRequest());

        // Invalid status jump REGISTERED -> DELIVERED rejected
        String invalidTransition = """
                {
                  "shipmentId": %d,
                  "eventStatus": "DELIVERED",
                  "hubId": 1,
                  "remarks": "Skipping steps",
                  "updatedBy": "junit-tester"
                }
                """.formatted(shipmentId);

        mockMvc.perform(post("/api/tracking-events")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidTransition))
                .andExpect(status().isBadRequest());

        // Valid transition REGISTERED -> PICKED_UP updates shipment status and appends timeline
        String validTransition = """
                {
                  "shipmentId": %d,
                  "eventStatus": "PICKED_UP",
                  "hubId": 1,
                  "remarks": "Picked up by Karthik",
                  "updatedBy": "Karthik Reddy"
                }
                """.formatted(shipmentId);

        mockMvc.perform(post("/api/tracking-events")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validTransition))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.eventStatus").value("PICKED_UP"));

        mockMvc.perform(get("/api/shipments/TRK-TEST-88001/timeline"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.shipment.shipmentStatus").value("PICKED_UP"))
                .andExpect(jsonPath("$.events", hasSize(2)));

        // Rule 11: Prevent deletion of shipment with tracking history
        mockMvc.perform(delete("/api/shipments/" + shipmentId))
                .andExpect(status().isConflict());
    }

    @Test
    void dashboardExcludesDeliveredFromOverdue() throws Exception {
        MvcResult result = mockMvc.perform(get("/api/dashboard/summary"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalShipments", greaterThanOrEqualTo(8)))
                .andExpect(jsonPath("$.overdueShipments").isArray())
                .andReturn();

        JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
        for (JsonNode item : root.get("overdueShipments")) {
            String status = item.get("shipmentStatus").asText();
            org.junit.jupiter.api.Assertions.assertNotEquals("DELIVERED", status);
            org.junit.jupiter.api.Assertions.assertNotEquals("CANCELLED", status);
        }
    }
}

package com.logistics.tracking.controller;

import com.logistics.tracking.dto.ShipmentRequest;
import com.logistics.tracking.dto.ShipmentResponse;
import com.logistics.tracking.dto.ShipmentTimelineResponse;
import com.logistics.tracking.entity.ShipmentStatus;
import com.logistics.tracking.service.ShipmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    private final ShipmentService shipmentService;

    public ShipmentController(ShipmentService shipmentService) {
        this.shipmentService = shipmentService;
    }

    @GetMapping
    public List<ShipmentResponse> getAllShipments(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) ShipmentStatus status,
            @RequestParam(required = false) Long hubId,
            @RequestParam(required = false) Long driverId
    ) {
        return shipmentService.findAll(search, status, hubId, driverId);
    }

    @GetMapping("/generate-tracking-number")
    public Map<String, String> generateTrackingNumber() {
        return Map.of("trackingNumber", shipmentService.generateUniqueTrackingNumber());
    }

    @GetMapping("/{id}")
    public ShipmentResponse getShipmentById(@PathVariable Long id) {
        return shipmentService.findById(id);
    }

    @GetMapping("/{trackingNumber}/timeline")
    public ShipmentTimelineResponse getShipmentTimeline(@PathVariable String trackingNumber) {
        return shipmentService.getTimeline(trackingNumber);
    }

    @PostMapping
    public ResponseEntity<ShipmentResponse> createShipment(@Valid @RequestBody ShipmentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(shipmentService.create(request));
    }

    @PutMapping("/{id}")
    public ShipmentResponse updateShipment(@PathVariable Long id, @Valid @RequestBody ShipmentRequest request) {
        return shipmentService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShipment(@PathVariable Long id) {
        shipmentService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

package com.logistics.tracking.controller;

import com.logistics.tracking.dto.DriverAvailabilityRequest;
import com.logistics.tracking.dto.DriverRequest;
import com.logistics.tracking.dto.DriverResponse;
import com.logistics.tracking.entity.DriverAvailability;
import com.logistics.tracking.service.DriverService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drivers")
public class DriverController {

    private final DriverService driverService;

    public DriverController(DriverService driverService) {
        this.driverService = driverService;
    }

    @GetMapping
    public List<DriverResponse> getAllDrivers(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) DriverAvailability availability
    ) {
        return driverService.findAll(search, availability);
    }

    @GetMapping("/{id}")
    public DriverResponse getDriverById(@PathVariable Long id) {
        return driverService.findById(id);
    }

    @PostMapping
    public ResponseEntity<DriverResponse> createDriver(@Valid @RequestBody DriverRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(driverService.create(request));
    }

    @PutMapping("/{id}")
    public DriverResponse updateDriver(@PathVariable Long id, @Valid @RequestBody DriverRequest request) {
        return driverService.update(id, request);
    }

    @PatchMapping("/{id}/availability")
    public DriverResponse updateDriverAvailability(
            @PathVariable Long id,
            @Valid @RequestBody DriverAvailabilityRequest request
    ) {
        return driverService.updateAvailability(id, request.availabilityStatus());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDriver(@PathVariable Long id) {
        driverService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

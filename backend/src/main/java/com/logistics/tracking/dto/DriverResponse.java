package com.logistics.tracking.dto;

import com.logistics.tracking.entity.DriverAvailability;

public record DriverResponse(
        Long driverId,
        String driverCode,
        String fullName,
        String phone,
        String licenceNumber,
        DriverAvailability availabilityStatus
) {
}

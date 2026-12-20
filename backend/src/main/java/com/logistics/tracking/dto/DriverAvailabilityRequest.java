package com.logistics.tracking.dto;

import com.logistics.tracking.entity.DriverAvailability;
import jakarta.validation.constraints.NotNull;

public record DriverAvailabilityRequest(
        @NotNull(message = "Availability status is required.")
        DriverAvailability availabilityStatus
) {
}

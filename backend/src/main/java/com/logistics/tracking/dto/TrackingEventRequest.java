package com.logistics.tracking.dto;

import com.logistics.tracking.entity.ShipmentStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public record TrackingEventRequest(
        Long shipmentId,

        String trackingNumber,

        LocalDateTime eventDateTime,

        @NotNull(message = "Event status is required.")
        ShipmentStatus eventStatus,

        Long hubId,

        @NotBlank(message = "Remarks are required for tracking events.")
        @Size(max = 500, message = "Remarks must not exceed 500 characters.")
        String remarks,

        @NotBlank(message = "Updated by is required.")
        @Size(max = 100, message = "Updated by must not exceed 100 characters.")
        String updatedBy
) {
}

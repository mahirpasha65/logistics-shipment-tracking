package com.logistics.tracking.dto;

import com.logistics.tracking.entity.ShipmentStatus;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ShipmentRequest(
        @Size(max = 40, message = "Tracking number must not exceed 40 characters.")
        String trackingNumber,

        @NotNull(message = "Customer is required.")
        Long customerId,

        Long driverId,

        @NotNull(message = "Origin hub is required.")
        Long originHubId,

        @NotBlank(message = "Destination address is required.")
        @Size(max = 255, message = "Destination address must not exceed 255 characters.")
        String destinationAddress,

        @NotBlank(message = "Destination city is required.")
        @Size(max = 80, message = "Destination city must not exceed 80 characters.")
        String destinationCity,

        @NotNull(message = "Expected delivery date is required.")
        LocalDate expectedDeliveryDate,

        ShipmentStatus shipmentStatus,

        @NotNull(message = "Shipment weight is required.")
        @DecimalMin(value = "0.01", message = "Weight must be greater than 0.")
        BigDecimal weight,

        @Size(max = 500, message = "Remarks must not exceed 500 characters.")
        String remarks,

        @Size(max = 100, message = "Updated by must not exceed 100 characters.")
        String updatedBy
) {
}

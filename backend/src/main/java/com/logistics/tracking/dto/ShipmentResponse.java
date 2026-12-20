package com.logistics.tracking.dto;

import com.logistics.tracking.entity.ShipmentStatus;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ShipmentResponse(
        Long shipmentId,
        String trackingNumber,
        Long customerId,
        String customerCode,
        String customerName,
        String customerPhone,
        Long driverId,
        String driverCode,
        String driverName,
        String driverPhone,
        Long originHubId,
        String originHubCode,
        String originHubName,
        String originHubCity,
        String destinationAddress,
        String destinationCity,
        LocalDate createdDate,
        LocalDate expectedDeliveryDate,
        ShipmentStatus shipmentStatus,
        BigDecimal weight,
        boolean overdue
) {
}

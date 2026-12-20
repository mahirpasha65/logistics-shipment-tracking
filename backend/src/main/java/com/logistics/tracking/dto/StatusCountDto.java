package com.logistics.tracking.dto;

import com.logistics.tracking.entity.ShipmentStatus;

public record StatusCountDto(
        ShipmentStatus status,
        long count
) {
}

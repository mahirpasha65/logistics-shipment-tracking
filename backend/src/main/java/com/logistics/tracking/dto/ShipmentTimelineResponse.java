package com.logistics.tracking.dto;

import com.logistics.tracking.entity.ShipmentStatus;

import java.util.List;
import java.util.Set;

public record ShipmentTimelineResponse(
        ShipmentResponse shipment,
        List<TrackingEventResponse> events,
        Set<ShipmentStatus> allowedNextStatuses
) {
}

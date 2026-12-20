package com.logistics.tracking.dto;

import java.util.List;

public record DashboardSummaryResponse(
        long totalShipments,
        long pendingShipments,
        long inTransitShipments,
        long deliveredShipments,
        long delayedShipments,
        long cancelledShipments,
        long overdueCount,
        List<StatusCountDto> statusDistribution,
        List<ShipmentResponse> recentShipments,
        List<ShipmentResponse> upcomingDeliveries,
        List<ShipmentResponse> overdueShipments
) {
}

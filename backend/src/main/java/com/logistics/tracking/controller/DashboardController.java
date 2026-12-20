package com.logistics.tracking.controller;

import com.logistics.tracking.dto.DashboardSummaryResponse;
import com.logistics.tracking.dto.ShipmentResponse;
import com.logistics.tracking.dto.StatusCountDto;
import com.logistics.tracking.service.DashboardService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary")
    public DashboardSummaryResponse getSummary() {
        return dashboardService.getSummary();
    }

    @GetMapping("/status-distribution")
    public List<StatusCountDto> getStatusDistribution() {
        return dashboardService.getStatusDistribution();
    }

    @GetMapping("/recent-shipments")
    public List<ShipmentResponse> getRecentShipments() {
        return dashboardService.getRecentShipments();
    }

    @GetMapping("/upcoming-deliveries")
    public List<ShipmentResponse> getUpcomingDeliveries() {
        return dashboardService.getUpcomingDeliveries();
    }

    @GetMapping("/overdue-shipments")
    public List<ShipmentResponse> getOverdueShipments() {
        return dashboardService.getOverdueShipments();
    }
}

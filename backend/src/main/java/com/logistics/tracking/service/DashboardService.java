package com.logistics.tracking.service;

import com.logistics.tracking.dto.DashboardSummaryResponse;
import com.logistics.tracking.dto.ShipmentResponse;
import com.logistics.tracking.dto.StatusCountDto;
import com.logistics.tracking.entity.ShipmentStatus;
import com.logistics.tracking.repository.ShipmentRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    private final ShipmentRepository shipmentRepository;
    private final DtoMapper mapper;

    public DashboardService(ShipmentRepository shipmentRepository, DtoMapper mapper) {
        this.shipmentRepository = shipmentRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public DashboardSummaryResponse getSummary() {
        Map<ShipmentStatus, Long> counts = getStatusCountMap();
        LocalDate today = LocalDate.now();

        long total = shipmentRepository.count();
        long pending = counts.getOrDefault(ShipmentStatus.REGISTERED, 0L)
                + counts.getOrDefault(ShipmentStatus.PICKED_UP, 0L);
        long inTransit = counts.getOrDefault(ShipmentStatus.IN_TRANSIT, 0L)
                + counts.getOrDefault(ShipmentStatus.OUT_FOR_DELIVERY, 0L);
        long delivered = counts.getOrDefault(ShipmentStatus.DELIVERED, 0L);
        long delayed = counts.getOrDefault(ShipmentStatus.DELAYED, 0L);
        long cancelled = counts.getOrDefault(ShipmentStatus.CANCELLED, 0L);
        long overdueCount = shipmentRepository.countOverdueShipments(today);

        return new DashboardSummaryResponse(
                total,
                pending,
                inTransit,
                delivered,
                delayed,
                cancelled,
                overdueCount,
                toStatusDistributionList(counts),
                getRecentShipments(),
                getUpcomingDeliveries(),
                getOverdueShipments()
        );
    }

    @Transactional(readOnly = true)
    public List<StatusCountDto> getStatusDistribution() {
        return toStatusDistributionList(getStatusCountMap());
    }

    @Transactional(readOnly = true)
    public List<ShipmentResponse> getRecentShipments() {
        return shipmentRepository.findRecentShipments(PageRequest.of(0, 8))
                .stream()
                .map(mapper::toShipmentResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ShipmentResponse> getUpcomingDeliveries() {
        return shipmentRepository.findUpcomingDeliveries(LocalDate.now(), PageRequest.of(0, 8))
                .stream()
                .map(mapper::toShipmentResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ShipmentResponse> getOverdueShipments() {
        return shipmentRepository.findOverdueShipments(LocalDate.now())
                .stream()
                .map(mapper::toShipmentResponse)
                .toList();
    }

    private Map<ShipmentStatus, Long> getStatusCountMap() {
        Map<ShipmentStatus, Long> map = new EnumMap<>(ShipmentStatus.class);
        for (ShipmentStatus status : ShipmentStatus.values()) {
            map.put(status, 0L);
        }
        for (Object[] row : shipmentRepository.countGroupedByStatus()) {
            ShipmentStatus status = (ShipmentStatus) row[0];
            Long count = (Long) row[1];
            map.put(status, count);
        }
        return map;
    }

    private List<StatusCountDto> toStatusDistributionList(Map<ShipmentStatus, Long> counts) {
        List<StatusCountDto> list = new ArrayList<>();
        for (ShipmentStatus status : ShipmentStatus.values()) {
            list.add(new StatusCountDto(status, counts.getOrDefault(status, 0L)));
        }
        return list;
    }
}

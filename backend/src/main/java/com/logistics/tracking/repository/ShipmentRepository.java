package com.logistics.tracking.repository;

import com.logistics.tracking.entity.Shipment;
import com.logistics.tracking.entity.ShipmentStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

    boolean existsByTrackingNumberIgnoreCase(String trackingNumber);

    boolean existsByTrackingNumberIgnoreCaseAndShipmentIdNot(String trackingNumber, Long shipmentId);

    boolean existsByCustomerCustomerId(Long customerId);

    boolean existsByDriverDriverId(Long driverId);

    boolean existsByOriginHubHubId(Long hubId);

    @EntityGraph(attributePaths = {"customer", "driver", "originHub"})
    Optional<Shipment> findByTrackingNumberIgnoreCase(String trackingNumber);

    @EntityGraph(attributePaths = {"customer", "driver", "originHub"})
    @Query("SELECT s FROM Shipment s WHERE s.shipmentId = :id")
    Optional<Shipment> findDetailedById(@Param("id") Long id);

    @EntityGraph(attributePaths = {"customer", "driver", "originHub"})
    @Query("""
            SELECT s FROM Shipment s
            WHERE (:status IS NULL OR s.shipmentStatus = :status)
              AND (:hubId IS NULL OR s.originHub.hubId = :hubId)
              AND (:driverId IS NULL OR s.driver.driverId = :driverId)
              AND (:q IS NULL OR :q = '' OR
                   LOWER(s.trackingNumber) LIKE LOWER(CONCAT('%', :q, '%')) OR
                   LOWER(s.destinationCity) LIKE LOWER(CONCAT('%', :q, '%')) OR
                   LOWER(s.destinationAddress) LIKE LOWER(CONCAT('%', :q, '%')) OR
                   LOWER(s.customer.name) LIKE LOWER(CONCAT('%', :q, '%')))
            ORDER BY s.shipmentId DESC
            """)
    List<Shipment> search(
            @Param("q") String query,
            @Param("status") ShipmentStatus status,
            @Param("hubId") Long hubId,
            @Param("driverId") Long driverId
    );

    long countByShipmentStatus(ShipmentStatus status);

    @Query("SELECT s.shipmentStatus, COUNT(s) FROM Shipment s GROUP BY s.shipmentStatus")
    List<Object[]> countGroupedByStatus();

    @EntityGraph(attributePaths = {"customer", "driver", "originHub"})
    @Query("SELECT s FROM Shipment s ORDER BY s.createdDate DESC, s.shipmentId DESC")
    List<Shipment> findRecentShipments(Pageable pageable);

    @EntityGraph(attributePaths = {"customer", "driver", "originHub"})
    @Query("""
            SELECT s FROM Shipment s
            WHERE s.expectedDeliveryDate >= :today
              AND s.shipmentStatus NOT IN ('DELIVERED', 'CANCELLED')
            ORDER BY s.expectedDeliveryDate ASC, s.shipmentId ASC
            """)
    List<Shipment> findUpcomingDeliveries(@Param("today") LocalDate today, Pageable pageable);

    @EntityGraph(attributePaths = {"customer", "driver", "originHub"})
    @Query("""
            SELECT s FROM Shipment s
            WHERE s.expectedDeliveryDate < :today
              AND s.shipmentStatus NOT IN ('DELIVERED', 'CANCELLED')
            ORDER BY s.expectedDeliveryDate ASC, s.shipmentId ASC
            """)
    List<Shipment> findOverdueShipments(@Param("today") LocalDate today);

    @Query("""
            SELECT COUNT(s) FROM Shipment s
            WHERE s.expectedDeliveryDate < :today
              AND s.shipmentStatus NOT IN ('DELIVERED', 'CANCELLED')
            """)
    long countOverdueShipments(@Param("today") LocalDate today);
}

package com.logistics.tracking.repository;

import com.logistics.tracking.entity.TrackingEvent;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface TrackingEventRepository extends JpaRepository<TrackingEvent, Long> {

    boolean existsByShipmentShipmentId(Long shipmentId);

    boolean existsByHubHubId(Long hubId);

    @EntityGraph(attributePaths = {"shipment", "hub"})
    @Query("SELECT t FROM TrackingEvent t ORDER BY t.eventDateTime DESC, t.eventId DESC")
    List<TrackingEvent> findAllDetailedOrderByDateDesc();

    @EntityGraph(attributePaths = {"shipment", "hub"})
    @Query("""
            SELECT t FROM TrackingEvent t
            WHERE t.shipment.shipmentId = :shipmentId
            ORDER BY t.eventDateTime ASC, t.eventId ASC
            """)
    List<TrackingEvent> findByShipmentIdChronological(@Param("shipmentId") Long shipmentId);

    @EntityGraph(attributePaths = {"shipment", "hub"})
    @Query("""
            SELECT t FROM TrackingEvent t
            WHERE LOWER(t.shipment.trackingNumber) = LOWER(:trackingNumber)
            ORDER BY t.eventDateTime ASC, t.eventId ASC
            """)
    List<TrackingEvent> findByTrackingNumberChronological(@Param("trackingNumber") String trackingNumber);

    Optional<TrackingEvent> findTopByShipmentShipmentIdOrderByEventDateTimeDescEventIdDesc(Long shipmentId);
}

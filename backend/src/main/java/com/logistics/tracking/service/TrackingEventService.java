package com.logistics.tracking.service;

import com.logistics.tracking.dto.TrackingEventRequest;
import com.logistics.tracking.dto.TrackingEventResponse;
import com.logistics.tracking.entity.Hub;
import com.logistics.tracking.entity.Shipment;
import com.logistics.tracking.entity.TrackingEvent;
import com.logistics.tracking.exception.BusinessRuleException;
import com.logistics.tracking.exception.ResourceNotFoundException;
import com.logistics.tracking.repository.ShipmentRepository;
import com.logistics.tracking.repository.TrackingEventRepository;
import com.logistics.tracking.validation.ShipmentStatusValidator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TrackingEventService {

    private final TrackingEventRepository trackingEventRepository;
    private final ShipmentRepository shipmentRepository;
    private final HubService hubService;
    private final ShipmentStatusValidator statusValidator;
    private final DtoMapper mapper;

    public TrackingEventService(
            TrackingEventRepository trackingEventRepository,
            ShipmentRepository shipmentRepository,
            HubService hubService,
            ShipmentStatusValidator statusValidator,
            DtoMapper mapper
    ) {
        this.trackingEventRepository = trackingEventRepository;
        this.shipmentRepository = shipmentRepository;
        this.hubService = hubService;
        this.statusValidator = statusValidator;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<TrackingEventResponse> findAll(Long shipmentId, String trackingNumber) {
        List<TrackingEvent> events;
        if (shipmentId != null) {
            if (!shipmentRepository.existsById(shipmentId)) {
                throw new ResourceNotFoundException("Shipment not found with ID: " + shipmentId);
            }
            events = trackingEventRepository.findByShipmentIdChronological(shipmentId);
        } else if (trackingNumber != null && !trackingNumber.isBlank()) {
            events = trackingEventRepository.findByTrackingNumberChronological(trackingNumber.trim());
        } else {
            events = trackingEventRepository.findAllDetailedOrderByDateDesc();
        }
        return events.stream().map(mapper::toTrackingEventResponse).toList();
    }

    @Transactional
    public TrackingEventResponse appendEvent(TrackingEventRequest request) {
        Shipment shipment = resolveShipment(request);
        Hub hub = request.hubId() != null ? hubService.getEntity(request.hubId()) : null;

        statusValidator.validateTransition(shipment.getShipmentStatus(), request.eventStatus());

        LocalDateTime eventTime = request.eventDateTime() != null
                ? request.eventDateTime()
                : LocalDateTime.now();

        Optional<TrackingEvent> latestOpt = trackingEventRepository
                .findTopByShipmentShipmentIdOrderByEventDateTimeDescEventIdDesc(shipment.getShipmentId());
        if (latestOpt.isPresent() && eventTime.isBefore(latestOpt.get().getEventDateTime())) {
            throw new BusinessRuleException(
                    "Event date/time (" + eventTime + ") cannot be earlier than the latest recorded event ("
                            + latestOpt.get().getEventDateTime() + ")."
            );
        }

        TrackingEvent event = new TrackingEvent();
        event.setShipment(shipment);
        event.setEventDateTime(eventTime);
        event.setEventStatus(request.eventStatus());
        event.setHub(hub);
        event.setRemarks(request.remarks().trim());
        event.setUpdatedBy(request.updatedBy().trim());

        TrackingEvent savedEvent = trackingEventRepository.save(event);

        // Rule 7: Keep shipment status synchronized with the latest valid tracking event
        shipment.setShipmentStatus(request.eventStatus());
        shipmentRepository.save(shipment);

        return mapper.toTrackingEventResponse(savedEvent);
    }

    private Shipment resolveShipment(TrackingEventRequest request) {
        if (request.shipmentId() != null) {
            return shipmentRepository.findDetailedById(request.shipmentId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Shipment not found with ID: " + request.shipmentId()));
        }
        if (request.trackingNumber() != null && !request.trackingNumber().isBlank()) {
            return shipmentRepository.findByTrackingNumberIgnoreCase(request.trackingNumber().trim())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Shipment not found for tracking number: " + request.trackingNumber()));
        }
        throw new BusinessRuleException("Either shipmentId or trackingNumber must be provided.");
    }
}

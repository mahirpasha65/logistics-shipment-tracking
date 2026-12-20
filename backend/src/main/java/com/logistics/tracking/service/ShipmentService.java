package com.logistics.tracking.service;

import com.logistics.tracking.dto.ShipmentRequest;
import com.logistics.tracking.dto.ShipmentResponse;
import com.logistics.tracking.dto.ShipmentTimelineResponse;
import com.logistics.tracking.dto.TrackingEventResponse;
import com.logistics.tracking.entity.Customer;
import com.logistics.tracking.entity.Driver;
import com.logistics.tracking.entity.Hub;
import com.logistics.tracking.entity.Shipment;
import com.logistics.tracking.entity.ShipmentStatus;
import com.logistics.tracking.entity.TrackingEvent;
import com.logistics.tracking.exception.BusinessRuleException;
import com.logistics.tracking.exception.DuplicateResourceException;
import com.logistics.tracking.exception.ResourceNotFoundException;
import com.logistics.tracking.repository.ShipmentRepository;
import com.logistics.tracking.repository.TrackingEventRepository;
import com.logistics.tracking.validation.ShipmentStatusValidator;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.List;

@Service
public class ShipmentService {

    private static final SecureRandom RANDOM = new SecureRandom();

    private final ShipmentRepository shipmentRepository;
    private final TrackingEventRepository trackingEventRepository;
    private final CustomerService customerService;
    private final DriverService driverService;
    private final HubService hubService;
    private final ShipmentStatusValidator statusValidator;
    private final DtoMapper mapper;

    public ShipmentService(
            ShipmentRepository shipmentRepository,
            TrackingEventRepository trackingEventRepository,
            CustomerService customerService,
            DriverService driverService,
            HubService hubService,
            ShipmentStatusValidator statusValidator,
            DtoMapper mapper
    ) {
        this.shipmentRepository = shipmentRepository;
        this.trackingEventRepository = trackingEventRepository;
        this.customerService = customerService;
        this.driverService = driverService;
        this.hubService = hubService;
        this.statusValidator = statusValidator;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<ShipmentResponse> findAll(String search, ShipmentStatus status, Long hubId, Long driverId) {
        String q = (search == null) ? "" : search.trim();
        return shipmentRepository.search(q, status, hubId, driverId)
                .stream()
                .map(mapper::toShipmentResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ShipmentResponse findById(Long id) {
        Shipment shipment = shipmentRepository.findDetailedById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shipment not found with ID: " + id));
        return mapper.toShipmentResponse(shipment);
    }

    @Transactional(readOnly = true)
    public String generateUniqueTrackingNumber() {
        int year = Year.now().getValue();
        for (int i = 0; i < 20; i++) {
            int seq = 100000 + RANDOM.nextInt(900000);
            String candidate = "TRK-" + year + "-" + seq;
            if (!shipmentRepository.existsByTrackingNumberIgnoreCase(candidate)) {
                return candidate;
            }
        }
        return "TRK-" + year + "-" + (System.currentTimeMillis() % 1_000_000L);
    }

    @Transactional
    public ShipmentResponse create(ShipmentRequest request) {
        Customer customer = customerService.getEntity(request.customerId());
        Hub originHub = hubService.getEntity(request.originHubId());
        Driver driver = request.driverId() != null ? driverService.getEntity(request.driverId()) : null;

        LocalDate createdDate = LocalDate.now();
        statusValidator.validateDatesForCreation(createdDate, request.expectedDeliveryDate());

        if (request.shipmentStatus() != null && request.shipmentStatus() != ShipmentStatus.REGISTERED) {
            throw new BusinessRuleException("New shipments must be created with initial status REGISTERED.");
        }

        String trackingNumber = (request.trackingNumber() == null || request.trackingNumber().isBlank())
                ? generateUniqueTrackingNumber()
                : request.trackingNumber().trim().toUpperCase();

        if (shipmentRepository.existsByTrackingNumberIgnoreCase(trackingNumber)) {
            throw new DuplicateResourceException("Tracking number '" + trackingNumber + "' already exists.");
        }

        Shipment shipment = new Shipment();
        shipment.setTrackingNumber(trackingNumber);
        shipment.setCustomer(customer);
        shipment.setDriver(driver);
        shipment.setOriginHub(originHub);
        shipment.setDestinationAddress(request.destinationAddress().trim());
        shipment.setDestinationCity(request.destinationCity().trim());
        shipment.setCreatedDate(createdDate);
        shipment.setExpectedDeliveryDate(request.expectedDeliveryDate());
        shipment.setShipmentStatus(ShipmentStatus.REGISTERED);
        shipment.setWeight(request.weight());

        Shipment saved = shipmentRepository.save(shipment);

        TrackingEvent initialEvent = new TrackingEvent();
        initialEvent.setShipment(saved);
        initialEvent.setEventDateTime(LocalDateTime.now());
        initialEvent.setEventStatus(ShipmentStatus.REGISTERED);
        initialEvent.setHub(originHub);
        initialEvent.setRemarks((request.remarks() != null && !request.remarks().isBlank())
                ? request.remarks().trim()
                : "Shipment registered and waybill generated at " + originHub.getHubName() + ".");
        initialEvent.setUpdatedBy((request.updatedBy() != null && !request.updatedBy().isBlank())
                ? request.updatedBy().trim()
                : "system-intake");
        trackingEventRepository.save(initialEvent);

        return mapper.toShipmentResponse(saved);
    }

    @Transactional
    public ShipmentResponse update(Long id, ShipmentRequest request) {
        Shipment shipment = shipmentRepository.findDetailedById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shipment not found with ID: " + id));

        Customer customer = customerService.getEntity(request.customerId());
        Hub originHub = hubService.getEntity(request.originHubId());
        Driver driver = request.driverId() != null ? driverService.getEntity(request.driverId()) : null;

        statusValidator.validateDatesForUpdate(shipment.getCreatedDate(), request.expectedDeliveryDate());

        if (request.trackingNumber() != null && !request.trackingNumber().isBlank()) {
            String normalizedTracking = request.trackingNumber().trim().toUpperCase();
            if (shipmentRepository.existsByTrackingNumberIgnoreCaseAndShipmentIdNot(normalizedTracking, id)) {
                throw new DuplicateResourceException("Tracking number '" + normalizedTracking + "' already exists.");
            }
            shipment.setTrackingNumber(normalizedTracking);
        }

        shipment.setCustomer(customer);
        shipment.setDriver(driver);
        shipment.setOriginHub(originHub);
        shipment.setDestinationAddress(request.destinationAddress().trim());
        shipment.setDestinationCity(request.destinationCity().trim());
        shipment.setExpectedDeliveryDate(request.expectedDeliveryDate());
        shipment.setWeight(request.weight());

        if (request.shipmentStatus() != null && request.shipmentStatus() != shipment.getShipmentStatus()) {
            statusValidator.validateTransition(shipment.getShipmentStatus(), request.shipmentStatus());
            shipment.setShipmentStatus(request.shipmentStatus());

            TrackingEvent statusEvent = new TrackingEvent();
            statusEvent.setShipment(shipment);
            statusEvent.setEventDateTime(LocalDateTime.now());
            statusEvent.setEventStatus(request.shipmentStatus());
            statusEvent.setHub(originHub);
            statusEvent.setRemarks((request.remarks() != null && !request.remarks().isBlank())
                    ? request.remarks().trim()
                    : "Status updated to " + request.shipmentStatus() + " via shipment management.");
            statusEvent.setUpdatedBy((request.updatedBy() != null && !request.updatedBy().isBlank())
                    ? request.updatedBy().trim()
                    : "operations-admin");
            trackingEventRepository.save(statusEvent);
        }

        Shipment saved = shipmentRepository.save(shipment);
        return mapper.toShipmentResponse(saved);
    }

    @Transactional
    public void delete(Long id) {
        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shipment not found with ID: " + id));

        if (trackingEventRepository.existsByShipmentShipmentId(id)) {
            throw new BusinessRuleException(
                    "Cannot delete shipment '" + shipment.getTrackingNumber()
                            + "' because it already has tracking history. Cancel the shipment instead to preserve audit trail.",
                    HttpStatus.CONFLICT
            );
        }
        shipmentRepository.delete(shipment);
    }

    @Transactional(readOnly = true)
    public ShipmentTimelineResponse getTimeline(String trackingNumber) {
        Shipment shipment = shipmentRepository.findByTrackingNumberIgnoreCase(trackingNumber.trim())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No shipment found for tracking number: " + trackingNumber));

        List<TrackingEventResponse> events = trackingEventRepository
                .findByShipmentIdChronological(shipment.getShipmentId())
                .stream()
                .map(mapper::toTrackingEventResponse)
                .toList();

        return new ShipmentTimelineResponse(
                mapper.toShipmentResponse(shipment),
                events,
                statusValidator.getAllowedNextStatuses(shipment.getShipmentStatus())
        );
    }
}

package com.logistics.tracking.service;

import com.logistics.tracking.dto.CustomerResponse;
import com.logistics.tracking.dto.DriverResponse;
import com.logistics.tracking.dto.HubResponse;
import com.logistics.tracking.dto.ShipmentResponse;
import com.logistics.tracking.dto.TrackingEventResponse;
import com.logistics.tracking.entity.Customer;
import com.logistics.tracking.entity.Driver;
import com.logistics.tracking.entity.Hub;
import com.logistics.tracking.entity.Shipment;
import com.logistics.tracking.entity.ShipmentStatus;
import com.logistics.tracking.entity.TrackingEvent;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DtoMapper {

    public CustomerResponse toCustomerResponse(Customer c) {
        return new CustomerResponse(
                c.getCustomerId(),
                c.getCustomerCode(),
                c.getName(),
                c.getPhone(),
                c.getEmail(),
                c.getCustomerType()
        );
    }

    public DriverResponse toDriverResponse(Driver d) {
        return new DriverResponse(
                d.getDriverId(),
                d.getDriverCode(),
                d.getFullName(),
                d.getPhone(),
                d.getLicenceNumber(),
                d.getAvailabilityStatus()
        );
    }

    public HubResponse toHubResponse(Hub h) {
        return new HubResponse(
                h.getHubId(),
                h.getHubCode(),
                h.getHubName(),
                h.getCity(),
                h.getAddress(),
                h.getContactNumber()
        );
    }

    public ShipmentResponse toShipmentResponse(Shipment s) {
        Customer c = s.getCustomer();
        Driver d = s.getDriver();
        Hub h = s.getOriginHub();
        boolean overdue = s.getExpectedDeliveryDate().isBefore(LocalDate.now())
                && s.getShipmentStatus() != ShipmentStatus.DELIVERED
                && s.getShipmentStatus() != ShipmentStatus.CANCELLED;

        return new ShipmentResponse(
                s.getShipmentId(),
                s.getTrackingNumber(),
                c.getCustomerId(),
                c.getCustomerCode(),
                c.getName(),
                c.getPhone(),
                d != null ? d.getDriverId() : null,
                d != null ? d.getDriverCode() : null,
                d != null ? d.getFullName() : null,
                d != null ? d.getPhone() : null,
                h.getHubId(),
                h.getHubCode(),
                h.getHubName(),
                h.getCity(),
                s.getDestinationAddress(),
                s.getDestinationCity(),
                s.getCreatedDate(),
                s.getExpectedDeliveryDate(),
                s.getShipmentStatus(),
                s.getWeight(),
                overdue
        );
    }

    public TrackingEventResponse toTrackingEventResponse(TrackingEvent e) {
        Hub h = e.getHub();
        return new TrackingEventResponse(
                e.getEventId(),
                e.getShipment().getShipmentId(),
                e.getShipment().getTrackingNumber(),
                e.getEventDateTime(),
                e.getEventStatus(),
                h != null ? h.getHubId() : null,
                h != null ? h.getHubCode() : null,
                h != null ? h.getHubName() : null,
                h != null ? h.getCity() : null,
                e.getRemarks(),
                e.getUpdatedBy()
        );
    }
}

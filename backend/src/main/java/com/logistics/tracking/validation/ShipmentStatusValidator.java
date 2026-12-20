package com.logistics.tracking.validation;

import com.logistics.tracking.entity.ShipmentStatus;
import com.logistics.tracking.exception.BusinessRuleException;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.EnumMap;
import java.util.EnumSet;
import java.util.Map;
import java.util.Set;

@Component
public class ShipmentStatusValidator {

    private static final Map<ShipmentStatus, Set<ShipmentStatus>> ALLOWED_TRANSITIONS = new EnumMap<>(ShipmentStatus.class);

    static {
        ALLOWED_TRANSITIONS.put(ShipmentStatus.REGISTERED, EnumSet.of(
                ShipmentStatus.PICKED_UP,
                ShipmentStatus.DELAYED,
                ShipmentStatus.CANCELLED
        ));
        ALLOWED_TRANSITIONS.put(ShipmentStatus.PICKED_UP, EnumSet.of(
                ShipmentStatus.IN_TRANSIT,
                ShipmentStatus.DELAYED,
                ShipmentStatus.CANCELLED
        ));
        ALLOWED_TRANSITIONS.put(ShipmentStatus.IN_TRANSIT, EnumSet.of(
                ShipmentStatus.OUT_FOR_DELIVERY,
                ShipmentStatus.DELAYED,
                ShipmentStatus.CANCELLED
        ));
        ALLOWED_TRANSITIONS.put(ShipmentStatus.OUT_FOR_DELIVERY, EnumSet.of(
                ShipmentStatus.DELIVERED,
                ShipmentStatus.DELAYED,
                ShipmentStatus.CANCELLED
        ));
        ALLOWED_TRANSITIONS.put(ShipmentStatus.DELAYED, EnumSet.of(
                ShipmentStatus.PICKED_UP,
                ShipmentStatus.IN_TRANSIT,
                ShipmentStatus.OUT_FOR_DELIVERY,
                ShipmentStatus.DELIVERED,
                ShipmentStatus.CANCELLED
        ));
        ALLOWED_TRANSITIONS.put(ShipmentStatus.DELIVERED, EnumSet.noneOf(ShipmentStatus.class));
        ALLOWED_TRANSITIONS.put(ShipmentStatus.CANCELLED, EnumSet.noneOf(ShipmentStatus.class));
    }

    public void validateTransition(ShipmentStatus current, ShipmentStatus target) {
        if (target == null) {
            throw new BusinessRuleException("Target shipment status is required.");
        }
        if (current == target) {
            throw new BusinessRuleException("Shipment is already in status " + current + ".");
        }
        Set<ShipmentStatus> allowed = ALLOWED_TRANSITIONS.getOrDefault(current, EnumSet.noneOf(ShipmentStatus.class));
        if (!allowed.contains(target)) {
            throw new BusinessRuleException(
                    "Invalid status transition from " + current + " to " + target
                            + ". Allowed next statuses: " + (allowed.isEmpty() ? "NONE (terminal state)" : allowed)
            );
        }
    }

    public Set<ShipmentStatus> getAllowedNextStatuses(ShipmentStatus current) {
        return ALLOWED_TRANSITIONS.getOrDefault(current, EnumSet.noneOf(ShipmentStatus.class));
    }

    public void validateDatesForCreation(LocalDate createdDate, LocalDate expectedDeliveryDate) {
        if (expectedDeliveryDate == null) {
            throw new BusinessRuleException("Expected delivery date is required.");
        }
        if (expectedDeliveryDate.isBefore(createdDate)) {
            throw new BusinessRuleException("Expected delivery date cannot be earlier than creation date (" + createdDate + ").");
        }
    }

    public void validateDatesForUpdate(LocalDate createdDate, LocalDate expectedDeliveryDate) {
        if (expectedDeliveryDate == null) {
            throw new BusinessRuleException("Expected delivery date is required.");
        }
        if (expectedDeliveryDate.isBefore(createdDate)) {
            throw new BusinessRuleException("Expected delivery date (" + expectedDeliveryDate
                    + ") cannot be earlier than shipment created date (" + createdDate + ").");
        }
    }
}

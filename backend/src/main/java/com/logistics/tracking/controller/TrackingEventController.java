package com.logistics.tracking.controller;

import com.logistics.tracking.dto.TrackingEventRequest;
import com.logistics.tracking.dto.TrackingEventResponse;
import com.logistics.tracking.service.TrackingEventService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tracking-events")
public class TrackingEventController {

    private final TrackingEventService trackingEventService;

    public TrackingEventController(TrackingEventService trackingEventService) {
        this.trackingEventService = trackingEventService;
    }

    @GetMapping
    public List<TrackingEventResponse> getTrackingEvents(
            @RequestParam(required = false) Long shipmentId,
            @RequestParam(required = false) String trackingNumber
    ) {
        return trackingEventService.findAll(shipmentId, trackingNumber);
    }

    @PostMapping
    public ResponseEntity<TrackingEventResponse> createTrackingEvent(@Valid @RequestBody TrackingEventRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(trackingEventService.appendEvent(request));
    }
}

package com.logistics.tracking.controller;

import com.logistics.tracking.dto.HubRequest;
import com.logistics.tracking.dto.HubResponse;
import com.logistics.tracking.service.HubService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hubs")
public class HubController {

    private final HubService hubService;

    public HubController(HubService hubService) {
        this.hubService = hubService;
    }

    @GetMapping
    public List<HubResponse> getAllHubs(@RequestParam(required = false) String search) {
        return hubService.findAll(search);
    }

    @GetMapping("/{id}")
    public HubResponse getHubById(@PathVariable Long id) {
        return hubService.findById(id);
    }

    @PostMapping
    public ResponseEntity<HubResponse> createHub(@Valid @RequestBody HubRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hubService.create(request));
    }

    @PutMapping("/{id}")
    public HubResponse updateHub(@PathVariable Long id, @Valid @RequestBody HubRequest request) {
        return hubService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHub(@PathVariable Long id) {
        hubService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

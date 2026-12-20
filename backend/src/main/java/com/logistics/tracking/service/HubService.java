package com.logistics.tracking.service;

import com.logistics.tracking.dto.HubRequest;
import com.logistics.tracking.dto.HubResponse;
import com.logistics.tracking.entity.Hub;
import com.logistics.tracking.exception.BusinessRuleException;
import com.logistics.tracking.exception.DuplicateResourceException;
import com.logistics.tracking.exception.ResourceNotFoundException;
import com.logistics.tracking.repository.HubRepository;
import com.logistics.tracking.repository.ShipmentRepository;
import com.logistics.tracking.repository.TrackingEventRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class HubService {

    private final HubRepository hubRepository;
    private final ShipmentRepository shipmentRepository;
    private final TrackingEventRepository trackingEventRepository;
    private final DtoMapper mapper;

    public HubService(
            HubRepository hubRepository,
            ShipmentRepository shipmentRepository,
            TrackingEventRepository trackingEventRepository,
            DtoMapper mapper
    ) {
        this.hubRepository = hubRepository;
        this.shipmentRepository = shipmentRepository;
        this.trackingEventRepository = trackingEventRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<HubResponse> findAll(String search) {
        List<Hub> hubs = (search == null || search.isBlank())
                ? hubRepository.findAll(Sort.by(Sort.Direction.ASC, "hubId"))
                : hubRepository.search(search.trim());
        return hubs.stream().map(mapper::toHubResponse).toList();
    }

    @Transactional(readOnly = true)
    public HubResponse findById(Long id) {
        return mapper.toHubResponse(getEntity(id));
    }

    @Transactional
    public HubResponse create(HubRequest request) {
        String code = request.hubCode().trim().toUpperCase();
        if (hubRepository.existsByHubCodeIgnoreCase(code)) {
            throw new DuplicateResourceException("Hub code '" + code + "' already exists.");
        }
        Hub hub = new Hub();
        applyFields(hub, code, request);
        return mapper.toHubResponse(hubRepository.save(hub));
    }

    @Transactional
    public HubResponse update(Long id, HubRequest request) {
        Hub hub = getEntity(id);
        String code = request.hubCode().trim().toUpperCase();
        if (hubRepository.existsByHubCodeIgnoreCaseAndHubIdNot(code, id)) {
            throw new DuplicateResourceException("Hub code '" + code + "' already exists.");
        }
        applyFields(hub, code, request);
        return mapper.toHubResponse(hubRepository.save(hub));
    }

    @Transactional
    public void delete(Long id) {
        Hub hub = getEntity(id);
        if (shipmentRepository.existsByOriginHubHubId(id) || trackingEventRepository.existsByHubHubId(id)) {
            throw new BusinessRuleException(
                    "Cannot delete hub '" + hub.getHubName() + "' because it is referenced by shipments or tracking events.",
                    HttpStatus.CONFLICT
            );
        }
        hubRepository.delete(hub);
    }

    public Hub getEntity(Long id) {
        return hubRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hub not found with ID: " + id));
    }

    private void applyFields(Hub hub, String code, HubRequest request) {
        hub.setHubCode(code);
        hub.setHubName(request.hubName().trim());
        hub.setCity(request.city().trim());
        hub.setAddress(request.address().trim());
        hub.setContactNumber(request.contactNumber().trim());
    }
}

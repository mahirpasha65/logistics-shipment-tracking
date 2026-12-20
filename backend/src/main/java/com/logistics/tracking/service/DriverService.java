package com.logistics.tracking.service;

import com.logistics.tracking.dto.DriverRequest;
import com.logistics.tracking.dto.DriverResponse;
import com.logistics.tracking.entity.Driver;
import com.logistics.tracking.entity.DriverAvailability;
import com.logistics.tracking.exception.BusinessRuleException;
import com.logistics.tracking.exception.DuplicateResourceException;
import com.logistics.tracking.exception.ResourceNotFoundException;
import com.logistics.tracking.repository.DriverRepository;
import com.logistics.tracking.repository.ShipmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DriverService {

    private final DriverRepository driverRepository;
    private final ShipmentRepository shipmentRepository;
    private final DtoMapper mapper;

    public DriverService(
            DriverRepository driverRepository,
            ShipmentRepository shipmentRepository,
            DtoMapper mapper
    ) {
        this.driverRepository = driverRepository;
        this.shipmentRepository = shipmentRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<DriverResponse> findAll(String search, DriverAvailability availability) {
        String q = (search == null) ? "" : search.trim();
        return driverRepository.search(q, availability)
                .stream()
                .map(mapper::toDriverResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DriverResponse findById(Long id) {
        return mapper.toDriverResponse(getEntity(id));
    }

    @Transactional
    public DriverResponse create(DriverRequest request) {
        String code = request.driverCode().trim().toUpperCase();
        String licence = request.licenceNumber().trim().toUpperCase();
        if (driverRepository.existsByDriverCodeIgnoreCase(code)) {
            throw new DuplicateResourceException("Driver code '" + code + "' already exists.");
        }
        if (driverRepository.existsByLicenceNumberIgnoreCase(licence)) {
            throw new DuplicateResourceException("Licence number '" + licence + "' already exists.");
        }
        Driver driver = new Driver();
        applyFields(driver, code, licence, request);
        return mapper.toDriverResponse(driverRepository.save(driver));
    }

    @Transactional
    public DriverResponse update(Long id, DriverRequest request) {
        Driver driver = getEntity(id);
        String code = request.driverCode().trim().toUpperCase();
        String licence = request.licenceNumber().trim().toUpperCase();
        if (driverRepository.existsByDriverCodeIgnoreCaseAndDriverIdNot(code, id)) {
            throw new DuplicateResourceException("Driver code '" + code + "' already exists.");
        }
        if (driverRepository.existsByLicenceNumberIgnoreCaseAndDriverIdNot(licence, id)) {
            throw new DuplicateResourceException("Licence number '" + licence + "' already exists.");
        }
        applyFields(driver, code, licence, request);
        return mapper.toDriverResponse(driverRepository.save(driver));
    }

    @Transactional
    public DriverResponse updateAvailability(Long id, DriverAvailability availabilityStatus) {
        Driver driver = getEntity(id);
        driver.setAvailabilityStatus(availabilityStatus);
        return mapper.toDriverResponse(driverRepository.save(driver));
    }

    @Transactional
    public void delete(Long id) {
        Driver driver = getEntity(id);
        if (shipmentRepository.existsByDriverDriverId(id)) {
            throw new BusinessRuleException(
                    "Cannot delete driver '" + driver.getFullName() + "' because they are assigned to existing shipments.",
                    HttpStatus.CONFLICT
            );
        }
        driverRepository.delete(driver);
    }

    public Driver getEntity(Long id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Driver not found with ID: " + id));
    }

    private void applyFields(Driver driver, String code, String licence, DriverRequest request) {
        driver.setDriverCode(code);
        driver.setFullName(request.fullName().trim());
        driver.setPhone(request.phone().trim());
        driver.setLicenceNumber(licence);
        driver.setAvailabilityStatus(request.availabilityStatus());
    }
}

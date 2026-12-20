package com.logistics.tracking.repository;

import com.logistics.tracking.entity.Driver;
import com.logistics.tracking.entity.DriverAvailability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface DriverRepository extends JpaRepository<Driver, Long> {

    boolean existsByDriverCodeIgnoreCase(String driverCode);

    boolean existsByDriverCodeIgnoreCaseAndDriverIdNot(String driverCode, Long driverId);

    boolean existsByLicenceNumberIgnoreCase(String licenceNumber);

    boolean existsByLicenceNumberIgnoreCaseAndDriverIdNot(String licenceNumber, Long driverId);

    List<Driver> findByAvailabilityStatusOrderByFullNameAsc(DriverAvailability availabilityStatus);

    @Query("""
            SELECT d FROM Driver d
            WHERE (:availability IS NULL OR d.availabilityStatus = :availability)
              AND (:q IS NULL OR :q = '' OR
                   LOWER(d.driverCode) LIKE LOWER(CONCAT('%', :q, '%')) OR
                   LOWER(d.fullName) LIKE LOWER(CONCAT('%', :q, '%')) OR
                   LOWER(d.licenceNumber) LIKE LOWER(CONCAT('%', :q, '%')) OR
                   LOWER(d.phone) LIKE LOWER(CONCAT('%', :q, '%')))
            ORDER BY d.driverId DESC
            """)
    List<Driver> search(@Param("q") String query, @Param("availability") DriverAvailability availability);
}

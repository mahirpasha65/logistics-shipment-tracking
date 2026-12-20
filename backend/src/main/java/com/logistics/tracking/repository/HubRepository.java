package com.logistics.tracking.repository;

import com.logistics.tracking.entity.Hub;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface HubRepository extends JpaRepository<Hub, Long> {

    boolean existsByHubCodeIgnoreCase(String hubCode);

    boolean existsByHubCodeIgnoreCaseAndHubIdNot(String hubCode, Long hubId);

    @Query("""
            SELECT h FROM Hub h
            WHERE LOWER(h.hubCode) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(h.hubName) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(h.city) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(h.address) LIKE LOWER(CONCAT('%', :q, '%'))
            ORDER BY h.hubId ASC
            """)
    List<Hub> search(@Param("q") String query);
}

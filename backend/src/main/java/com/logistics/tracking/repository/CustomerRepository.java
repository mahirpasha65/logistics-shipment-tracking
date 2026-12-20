package com.logistics.tracking.repository;

import com.logistics.tracking.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByCustomerCodeIgnoreCase(String customerCode);

    boolean existsByCustomerCodeIgnoreCase(String customerCode);

    boolean existsByCustomerCodeIgnoreCaseAndCustomerIdNot(String customerCode, Long customerId);

    @Query("""
            SELECT c FROM Customer c
            WHERE LOWER(c.customerCode) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(c.name) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(c.email) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(c.phone) LIKE LOWER(CONCAT('%', :q, '%'))
            ORDER BY c.customerId DESC
            """)
    List<Customer> search(@Param("q") String query);
}

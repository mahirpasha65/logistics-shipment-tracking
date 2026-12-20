package com.logistics.tracking.service;

import com.logistics.tracking.dto.CustomerRequest;
import com.logistics.tracking.dto.CustomerResponse;
import com.logistics.tracking.entity.Customer;
import com.logistics.tracking.exception.BusinessRuleException;
import com.logistics.tracking.exception.DuplicateResourceException;
import com.logistics.tracking.exception.ResourceNotFoundException;
import com.logistics.tracking.repository.CustomerRepository;
import com.logistics.tracking.repository.ShipmentRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final ShipmentRepository shipmentRepository;
    private final DtoMapper mapper;

    public CustomerService(
            CustomerRepository customerRepository,
            ShipmentRepository shipmentRepository,
            DtoMapper mapper
    ) {
        this.customerRepository = customerRepository;
        this.shipmentRepository = shipmentRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<CustomerResponse> findAll(String search) {
        List<Customer> customers = (search == null || search.isBlank())
                ? customerRepository.findAll(Sort.by(Sort.Direction.DESC, "customerId"))
                : customerRepository.search(search.trim());
        return customers.stream().map(mapper::toCustomerResponse).toList();
    }

    @Transactional(readOnly = true)
    public CustomerResponse findById(Long id) {
        return mapper.toCustomerResponse(getEntity(id));
    }

    @Transactional
    public CustomerResponse create(CustomerRequest request) {
        String code = request.customerCode().trim().toUpperCase();
        if (customerRepository.existsByCustomerCodeIgnoreCase(code)) {
            throw new DuplicateResourceException("Customer code '" + code + "' already exists.");
        }
        Customer customer = new Customer();
        applyFields(customer, code, request);
        return mapper.toCustomerResponse(customerRepository.save(customer));
    }

    @Transactional
    public CustomerResponse update(Long id, CustomerRequest request) {
        Customer customer = getEntity(id);
        String code = request.customerCode().trim().toUpperCase();
        if (customerRepository.existsByCustomerCodeIgnoreCaseAndCustomerIdNot(code, id)) {
            throw new DuplicateResourceException("Customer code '" + code + "' already exists.");
        }
        applyFields(customer, code, request);
        return mapper.toCustomerResponse(customerRepository.save(customer));
    }

    @Transactional
    public void delete(Long id) {
        Customer customer = getEntity(id);
        if (shipmentRepository.existsByCustomerCustomerId(id)) {
            throw new BusinessRuleException(
                    "Cannot delete customer '" + customer.getName() + "' because shipments are linked to this customer.",
                    HttpStatus.CONFLICT
            );
        }
        customerRepository.delete(customer);
    }

    public Customer getEntity(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with ID: " + id));
    }

    private void applyFields(Customer customer, String normalizedCode, CustomerRequest request) {
        customer.setCustomerCode(normalizedCode);
        customer.setName(request.name().trim());
        customer.setPhone(request.phone().trim());
        customer.setEmail(request.email().trim().toLowerCase());
        customer.setCustomerType(request.customerType());
    }
}

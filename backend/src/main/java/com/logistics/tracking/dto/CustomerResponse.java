package com.logistics.tracking.dto;

import com.logistics.tracking.entity.CustomerType;

public record CustomerResponse(
        Long customerId,
        String customerCode,
        String name,
        String phone,
        String email,
        CustomerType customerType
) {
}

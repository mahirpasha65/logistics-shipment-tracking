package com.logistics.tracking.dto;

import com.logistics.tracking.entity.CustomerType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CustomerRequest(
        @NotBlank(message = "Customer code is required.")
        @Size(max = 30, message = "Customer code must not exceed 30 characters.")
        String customerCode,

        @NotBlank(message = "Customer name is required.")
        @Size(max = 120, message = "Customer name must not exceed 120 characters.")
        String name,

        @NotBlank(message = "Phone number is required.")
        @Pattern(regexp = "^[+0-9\\-\\s()]{7,25}$", message = "Phone number format is invalid.")
        String phone,

        @NotBlank(message = "Email address is required.")
        @Email(message = "Email address must be valid.")
        @Size(max = 120, message = "Email must not exceed 120 characters.")
        String email,

        @NotNull(message = "Customer type is required.")
        CustomerType customerType
) {
}

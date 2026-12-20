package com.logistics.tracking.dto;

import com.logistics.tracking.entity.DriverAvailability;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record DriverRequest(
        @NotBlank(message = "Driver code is required.")
        @Size(max = 30, message = "Driver code must not exceed 30 characters.")
        String driverCode,

        @NotBlank(message = "Full name is required.")
        @Size(max = 120, message = "Full name must not exceed 120 characters.")
        String fullName,

        @NotBlank(message = "Phone number is required.")
        @Pattern(regexp = "^[+0-9\\-\\s()]{7,25}$", message = "Phone number format is invalid.")
        String phone,

        @NotBlank(message = "Licence number is required.")
        @Size(max = 50, message = "Licence number must not exceed 50 characters.")
        String licenceNumber,

        @NotNull(message = "Availability status is required.")
        DriverAvailability availabilityStatus
) {
}

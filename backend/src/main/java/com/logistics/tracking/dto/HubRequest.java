package com.logistics.tracking.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record HubRequest(
        @NotBlank(message = "Hub code is required.")
        @Size(max = 30, message = "Hub code must not exceed 30 characters.")
        String hubCode,

        @NotBlank(message = "Hub name is required.")
        @Size(max = 120, message = "Hub name must not exceed 120 characters.")
        String hubName,

        @NotBlank(message = "City is required.")
        @Size(max = 80, message = "City must not exceed 80 characters.")
        String city,

        @NotBlank(message = "Address is required.")
        @Size(max = 255, message = "Address must not exceed 255 characters.")
        String address,

        @NotBlank(message = "Contact number is required.")
        @Pattern(regexp = "^[+0-9\\-\\s()]{7,25}$", message = "Contact number format is invalid.")
        String contactNumber
) {
}

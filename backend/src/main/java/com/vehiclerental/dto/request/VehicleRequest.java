package com.vehiclerental.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class VehicleRequest {
    @NotBlank(message = "Make is required")
    private String make;

    @NotBlank(message = "Model is required")
    private String model;

    private Integer manufactureYear;
    private String licensePlate;
    private Long categoryId;
    private BigDecimal pricePerDay;
    private String status;
    private String imageUrl;
    private String description;
    private Integer seats;
    private String transmission;
    private String fuelType;
}

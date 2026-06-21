package com.vehiclerental.dto.response;

import lombok.*;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VehicleResponse {
    private Long id;
    private String make;
    private String model;
    private Integer manufactureYear;
    private String licensePlate;
    private Long categoryId;
    private String categoryName;
    private BigDecimal pricePerDay;
    private String status;
    private String imageUrl;
    private String description;
    private Integer seats;
    private String transmission;
    private String fuelType;
}

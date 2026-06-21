package com.vehiclerental.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponse {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private Long vehicleId;
    private String vehicleName;
    private String vehicleLicensePlate;
    private String vehicleImageUrl;
    private LocalDate pickupDate;
    private LocalDate returnDate;
    private BigDecimal totalCost;
    private String status;
    private String pickupLocation;
    private String notes;
    private String paymentStatus;
    private LocalDateTime createdAt;
}

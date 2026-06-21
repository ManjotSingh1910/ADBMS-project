package com.vehiclerental.service;

import com.vehiclerental.dto.request.VehicleRequest;
import com.vehiclerental.dto.response.VehicleResponse;
import com.vehiclerental.entity.Category;
import com.vehiclerental.entity.Vehicle;
import com.vehiclerental.exception.BadRequestException;
import com.vehiclerental.exception.ResourceNotFoundException;
import com.vehiclerental.repository.BookingRepository;
import com.vehiclerental.repository.CategoryRepository;
import com.vehiclerental.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final CategoryRepository categoryRepository;
    private final BookingRepository bookingRepository;

    public List<VehicleResponse> searchVehicles(Long categoryId, String search,
                                                 BigDecimal minPrice, BigDecimal maxPrice, String status) {
        return vehicleRepository.searchVehicles(categoryId, search, minPrice, maxPrice, status)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public VehicleResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Transactional
    public VehicleResponse createVehicle(VehicleRequest req) {
        Category category = categoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + req.getCategoryId()));
        Vehicle v = Vehicle.builder()
            .make(req.getMake()).model(req.getModel()).manufactureYear(req.getManufactureYear())
                .licensePlate(req.getLicensePlate()).category(category)
                .pricePerDay(req.getPricePerDay()).status(req.getStatus() != null ? req.getStatus() : "AVAILABLE")
                .imageUrl(req.getImageUrl()).description(req.getDescription())
                .seats(req.getSeats()).transmission(req.getTransmission()).fuelType(req.getFuelType())
                .build();
        return toResponse(vehicleRepository.save(v));
    }

    @Transactional
    public VehicleResponse updateVehicle(Long id, VehicleRequest req) {
        Vehicle v = findById(id);
        if (req.getMake() != null) v.setMake(req.getMake());
        if (req.getModel() != null) v.setModel(req.getModel());
        if (req.getManufactureYear() != null) v.setManufactureYear(req.getManufactureYear());
        if (req.getLicensePlate() != null) v.setLicensePlate(req.getLicensePlate());
        if (req.getCategoryId() != null) {
            Category cat = categoryRepository.findById(req.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            v.setCategory(cat);
        }
        if (req.getPricePerDay() != null) v.setPricePerDay(req.getPricePerDay());
        if (req.getStatus() != null) v.setStatus(req.getStatus());
        if (req.getImageUrl() != null) v.setImageUrl(req.getImageUrl());
        if (req.getDescription() != null) v.setDescription(req.getDescription());
        if (req.getSeats() != null) v.setSeats(req.getSeats());
        if (req.getTransmission() != null) v.setTransmission(req.getTransmission());
        if (req.getFuelType() != null) v.setFuelType(req.getFuelType());
        return toResponse(vehicleRepository.save(v));
    }

    @Transactional
    public void deleteVehicle(Long id) {
        findById(id);
        long activeBookings = bookingRepository.countActiveBookingsByVehicleId(id);
        if (activeBookings > 0) {
            throw new BadRequestException("Cannot delete vehicle with active bookings");
        }
        vehicleRepository.deleteById(id);
    }

    private Vehicle findById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found: " + id));
    }

    public VehicleResponse toResponse(Vehicle v) {
        return VehicleResponse.builder()
            .id(v.getId()).make(v.getMake()).model(v.getModel()).manufactureYear(v.getManufactureYear())
                .licensePlate(v.getLicensePlate())
                .categoryId(v.getCategory().getId()).categoryName(v.getCategory().getName())
                .pricePerDay(v.getPricePerDay()).status(v.getStatus())
                .imageUrl(v.getImageUrl()).description(v.getDescription())
                .seats(v.getSeats()).transmission(v.getTransmission()).fuelType(v.getFuelType())
                .build();
    }
}

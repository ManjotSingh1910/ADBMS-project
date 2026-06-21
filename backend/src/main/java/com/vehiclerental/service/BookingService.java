package com.vehiclerental.service;

import com.vehiclerental.dto.request.BookingRequest;
import com.vehiclerental.dto.response.BookingResponse;
import com.vehiclerental.entity.Booking;
import com.vehiclerental.entity.Payment;
import com.vehiclerental.entity.User;
import com.vehiclerental.entity.Vehicle;
import com.vehiclerental.exception.BadRequestException;
import com.vehiclerental.exception.ResourceNotFoundException;
import com.vehiclerental.repository.BookingRepository;
import com.vehiclerental.repository.PaymentRepository;
import com.vehiclerental.repository.UserRepository;
import com.vehiclerental.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final VehicleRepository vehicleRepository;
    private final PaymentRepository paymentRepository;

    @Transactional
    public BookingResponse createBooking(BookingRequest request, String userEmail) {
        if (!request.getReturnDate().isAfter(request.getPickupDate())) {
            throw new BadRequestException("Return date must be after pickup date");
        }
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found: " + request.getVehicleId()));
        if (!"AVAILABLE".equals(vehicle.getStatus())) {
            throw new BadRequestException("Vehicle is not available for booking");
        }
        long overlaps = bookingRepository.countOverlappingBookings(
                request.getVehicleId(), request.getPickupDate(), request.getReturnDate());
        if (overlaps > 0) {
            throw new BadRequestException("Vehicle is already booked for the selected dates");
        }
        long days = ChronoUnit.DAYS.between(request.getPickupDate(), request.getReturnDate());
        BigDecimal totalCost = vehicle.getPricePerDay().multiply(BigDecimal.valueOf(days));

        Booking booking = Booking.builder()
                .user(user).vehicle(vehicle)
                .pickupDate(request.getPickupDate()).returnDate(request.getReturnDate())
                .totalCost(totalCost).status("PENDING")
                .pickupLocation(request.getPickupLocation())
                .notes(request.getNotes())
                .build();
        booking = bookingRepository.save(booking);

        Payment payment = Payment.builder()
                .booking(booking).amount(totalCost).status("PENDING")
                .build();
        paymentRepository.save(payment);

        log.info("Booking created: id={}, user={}, vehicle={}", booking.getId(), userEmail, vehicle.getId());
        return toResponse(booking);
    }

    public List<BookingResponse> getMyBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public BookingResponse getBookingById(Long id, String userEmail) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found: " + id));
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        boolean isAdmin = user.getRole().getName().equals("ROLE_ADMIN");
        if (!isAdmin && !booking.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You don't have access to this booking");
        }
        return toResponse(booking);
    }

    @Transactional
    public BookingResponse cancelBooking(Long id, String userEmail) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found: " + id));
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (!booking.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You don't have access to this booking");
        }
        if ("CANCELLED".equals(booking.getStatus()) || "COMPLETED".equals(booking.getStatus())) {
            throw new BadRequestException("Booking cannot be cancelled in status: " + booking.getStatus());
        }
        booking.setStatus("CANCELLED");
        Vehicle vehicle = booking.getVehicle();
        if ("RENTED".equals(vehicle.getStatus())) {
            vehicle.setStatus("AVAILABLE");
            vehicleRepository.save(vehicle);
        }
        return toResponse(bookingRepository.save(booking));
    }

    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public BookingResponse updateBookingStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found: " + id));
        booking.setStatus(status);
        return toResponse(bookingRepository.save(booking));
    }

    public BookingResponse toResponse(Booking b) {
        String paymentStatus = paymentRepository.findByBookingId(b.getId())
                .map(Payment::getStatus).orElse("PENDING");
        return BookingResponse.builder()
                .id(b.getId())
                .userId(b.getUser().getId()).userName(b.getUser().getName()).userEmail(b.getUser().getEmail())
                .vehicleId(b.getVehicle().getId())
                .vehicleName(b.getVehicle().getMake() + " " + b.getVehicle().getModel() + " " + b.getVehicle().getManufactureYear())
                .vehicleLicensePlate(b.getVehicle().getLicensePlate())
                .vehicleImageUrl(b.getVehicle().getImageUrl())
                .pickupDate(b.getPickupDate()).returnDate(b.getReturnDate())
                .totalCost(b.getTotalCost()).status(b.getStatus())
                .pickupLocation(b.getPickupLocation()).notes(b.getNotes())
                .paymentStatus(paymentStatus).createdAt(b.getCreatedAt())
                .build();
    }
}

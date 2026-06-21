package com.vehiclerental.service;

import com.vehiclerental.dto.request.PaymentRequest;
import com.vehiclerental.dto.response.PaymentResponse;
import com.vehiclerental.entity.Booking;
import com.vehiclerental.entity.Payment;
import com.vehiclerental.entity.User;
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

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final VehicleRepository vehicleRepository;

    @Transactional
    public PaymentResponse processPayment(Long bookingId, PaymentRequest request, String userEmail) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found: " + bookingId));
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (!booking.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You don't own this booking");
        }
        if (!"PENDING".equals(booking.getStatus())) {
            throw new BadRequestException("Booking is not in PENDING status");
        }
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseGet(() -> Payment.builder().booking(booking).amount(booking.getTotalCost()).build());

        // Simulate payment: 90% success rate
        boolean success = Math.random() > 0.10;
        String transactionId = "TXN" + UUID.randomUUID().toString().replace("-", "").substring(0, 16).toUpperCase();

        payment.setPaymentMethod(request.getPaymentMethod());
        payment.setCardLastFour(request.getCardLastFour());
        payment.setTransactionId(transactionId);

        if (success) {
            payment.setStatus("PAID");
            payment.setPaidAt(LocalDateTime.now());
            booking.setStatus("CONFIRMED");
            booking.getVehicle().setStatus("RENTED");
            vehicleRepository.save(booking.getVehicle());
            bookingRepository.save(booking);
            log.info("Payment SUCCESS: bookingId={}, txn={}", bookingId, transactionId);
        } else {
            payment.setStatus("FAILED");
            log.warn("Payment FAILED: bookingId={}, txn={}", bookingId, transactionId);
        }
        payment = paymentRepository.save(payment);
        return toResponse(payment);
    }

    public PaymentResponse getPaymentByBooking(Long bookingId) {
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found for booking: " + bookingId));
        return toResponse(payment);
    }

    public PaymentResponse toResponse(Payment p) {
        return PaymentResponse.builder()
                .id(p.getId()).bookingId(p.getBooking().getId())
                .amount(p.getAmount()).paymentMethod(p.getPaymentMethod())
                .status(p.getStatus()).transactionId(p.getTransactionId())
                .paidAt(p.getPaidAt()).cardLastFour(p.getCardLastFour())
                .build();
    }
}

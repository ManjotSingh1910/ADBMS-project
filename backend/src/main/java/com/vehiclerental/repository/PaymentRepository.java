package com.vehiclerental.repository;

import com.vehiclerental.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findByBookingId(Long bookingId);

    List<Payment> findAllByOrderByPaidAtDesc();

    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = 'PAID'")
    Optional<BigDecimal> sumPaidRevenue();
}

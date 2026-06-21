package com.vehiclerental.repository;

import com.vehiclerental.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Booking> findAllByOrderByCreatedAtDesc();

    long countByStatus(String status);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.vehicle.id = :vehicleId " +
           "AND b.status NOT IN ('CANCELLED') " +
           "AND NOT (b.returnDate <= :pickupDate OR b.pickupDate >= :returnDate)")
    long countOverlappingBookings(@Param("vehicleId") Long vehicleId,
                                  @Param("pickupDate") LocalDate pickupDate,
                                  @Param("returnDate") LocalDate returnDate);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.vehicle.id = :vehicleId " +
           "AND b.status IN ('PENDING', 'CONFIRMED')")
    long countActiveBookingsByVehicleId(@Param("vehicleId") Long vehicleId);
}

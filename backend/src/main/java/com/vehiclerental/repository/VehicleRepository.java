package com.vehiclerental.repository;

import com.vehiclerental.entity.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

    List<Vehicle> findByStatus(String status);

    long countByStatus(String status);

    @Query("SELECT v FROM Vehicle v WHERE " +
           "(:categoryId IS NULL OR v.category.id = :categoryId) AND " +
           "(:search IS NULL OR LOWER(v.make) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "   OR LOWER(v.model) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:minPrice IS NULL OR v.pricePerDay >= :minPrice) AND " +
           "(:maxPrice IS NULL OR v.pricePerDay <= :maxPrice) AND " +
           "(:status IS NULL OR v.status = :status) " +
           "ORDER BY v.id DESC")
    List<Vehicle> searchVehicles(@Param("categoryId") Long categoryId,
                                 @Param("search") String search,
                                 @Param("minPrice") BigDecimal minPrice,
                                 @Param("maxPrice") BigDecimal maxPrice,
                                 @Param("status") String status);
}

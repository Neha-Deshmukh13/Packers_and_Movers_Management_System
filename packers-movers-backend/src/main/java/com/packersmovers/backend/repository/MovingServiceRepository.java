package com.packersmovers.backend.repository;

import com.packersmovers.backend.entity.MovingService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovingServiceRepository extends JpaRepository<MovingService, String> {
    List<MovingService> findByProviderId(String providerId);
    List<MovingService> findByCategoryId(String categoryId);
}

package com.Crave.Bite.onlineFoodOrdering.dao;

import com.Crave.Bite.onlineFoodOrdering.entities.FoodItemEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.FoodStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodItemDao extends JpaRepository<FoodItemEntity, Long> {

    List<FoodItemEntity> findByStatus(FoodStatus status);

    List<FoodItemEntity> findByCategoryId(Long categoryId);

    List<FoodItemEntity> findByCategoryIdAndStatus(Long categoryId, FoodStatus status);

    List<FoodItemEntity> findByNameContainingIgnoreCase(String name);
}
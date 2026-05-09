package com.Crave.Bite.onlineFoodOrdering.dao;

import com.Crave.Bite.onlineFoodOrdering.entities.CartItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartItemDao extends JpaRepository<CartItemEntity, Long> {

    Optional<CartItemEntity> findByCartIdAndFoodItemId(Long cartId, Long foodItemId);
}
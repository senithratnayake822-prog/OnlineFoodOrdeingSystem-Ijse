package com.Crave.Bite.onlineFoodOrdering.dao;

import com.Crave.Bite.onlineFoodOrdering.entities.OrderItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderItemDao extends JpaRepository<OrderItemEntity, Long> {

    List<OrderItemEntity> findByOrderId(Long orderId);
}
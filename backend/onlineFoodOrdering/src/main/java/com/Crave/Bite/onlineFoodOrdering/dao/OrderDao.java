package com.Crave.Bite.onlineFoodOrdering.dao;

import com.Crave.Bite.onlineFoodOrdering.entities.OrderEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderDao extends JpaRepository<OrderEntity, Long> {

    List<OrderEntity> findByUserId(Long userId);

    List<OrderEntity> findByStatus(OrderStatus status);

    List<OrderEntity> findByUserIdAndStatus(Long userId, OrderStatus status);

    List<OrderEntity> findAllByOrderByCreatedAtDesc();
}
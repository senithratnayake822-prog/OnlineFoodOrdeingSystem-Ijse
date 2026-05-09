package com.Crave.Bite.onlineFoodOrdering.dao;

import com.Crave.Bite.onlineFoodOrdering.entities.PaymentEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentDao extends JpaRepository<PaymentEntity, Long> {

    Optional<PaymentEntity> findByOrderId(Long orderId);

    List<PaymentEntity> findByStatus(PaymentStatus status);

    List<PaymentEntity> findAllByOrderByPaymentDateDesc();
}
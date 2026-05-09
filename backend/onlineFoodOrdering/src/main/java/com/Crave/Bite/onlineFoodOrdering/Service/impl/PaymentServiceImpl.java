package com.Crave.Bite.onlineFoodOrdering.Service.impl;

import org.springframework.stereotype.Service;

import com.Crave.Bite.onlineFoodOrdering.Service.PaymentService;
import com.Crave.Bite.onlineFoodOrdering.dao.OrderDao;
import com.Crave.Bite.onlineFoodOrdering.dao.PaymentDao;
import com.Crave.Bite.onlineFoodOrdering.dto.PaymentRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.PaymentResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.entities.OrderEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.OrderStatus;
import com.Crave.Bite.onlineFoodOrdering.entities.PaymentEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.PaymentStatus;
import com.Crave.Bite.onlineFoodOrdering.exception.DataNotFoundException;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentDao paymentDao;
    private final OrderDao orderDao;

    @Override
    public PaymentResponseDTO processPayment(PaymentRequestDTO dto, Long userId) {

        OrderEntity order = orderDao.findById(dto.getOrderId())
                .orElseThrow(() -> new DataNotFoundException("Order not found"));

        if (!order.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        if (paymentDao.findByOrderId(order.getId()).isPresent()) {
            throw new RuntimeException("Payment already exists for this order");
        }

        PaymentEntity payment = new PaymentEntity();
        payment.setOrder(order);
        payment.setStatus(PaymentStatus.PENDING);

        paymentDao.save(payment);

        payment.setStatus(PaymentStatus.COMPLETED);

        order.setStatus(OrderStatus.PREPARING);

        return mapToResponse(payment);
    }

    @Override
    public PaymentResponseDTO getPaymentByOrderId(Long orderId) {

        PaymentEntity payment = paymentDao.findByOrderId(orderId)
                .orElseThrow(() -> new DataNotFoundException("Payment not found"));

        return mapToResponse(payment);
    }

    private PaymentResponseDTO mapToResponse(PaymentEntity payment) {

        return PaymentResponseDTO.builder()
                .paymentId(payment.getId())
                .orderId(payment.getOrder().getId())
                .status(payment.getStatus().name())
                .paymentDate(payment.getPaymentDate())
                .build();
    }
}
package com.Crave.Bite.onlineFoodOrdering.Service;

import com.Crave.Bite.onlineFoodOrdering.dto.PaymentRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.PaymentResponseDTO;

public interface PaymentService {

    PaymentResponseDTO processPayment(PaymentRequestDTO dto, Long userId);

    PaymentResponseDTO getPaymentByOrderId(Long orderId);
}
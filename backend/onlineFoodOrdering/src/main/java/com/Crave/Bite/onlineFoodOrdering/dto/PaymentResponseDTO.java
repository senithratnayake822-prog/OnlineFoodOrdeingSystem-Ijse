package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class PaymentResponseDTO {

    private Long paymentId;

    private Long orderId;

    private String status;

    private String paymentMethod;

    private LocalDateTime paymentDate;
}
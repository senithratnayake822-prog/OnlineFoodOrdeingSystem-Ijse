package com.Crave.Bite.onlineFoodOrdering.controller;

import com.Crave.Bite.onlineFoodOrdering.dto.PaymentRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.PaymentResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.Service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping
    public PaymentResponseDTO processPayment(@RequestBody @Valid PaymentRequestDTO dto,
                                             @RequestParam Long userId) {

        return paymentService.processPayment(dto, userId);
    }

    @GetMapping("/{orderId}")
    public PaymentResponseDTO getPaymentByOrderId(@PathVariable Long orderId) {

        return paymentService.getPaymentByOrderId(orderId);
    }
}
package com.Crave.Bite.onlineFoodOrdering.controller;

import com.Crave.Bite.onlineFoodOrdering.dto.OrderResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.PlaceOrderDTO;
import com.Crave.Bite.onlineFoodOrdering.Service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public OrderResponseDTO placeOrder(@RequestBody @Valid PlaceOrderDTO dto,
                                       @RequestParam Long userId) {

        return orderService.placeOrder(dto, userId);
    }

    @GetMapping("/user")
    public List<OrderResponseDTO> getUserOrders(@RequestParam Long userId) {

        return orderService.getOrdersByUser(userId);
    }

    @GetMapping
    public List<OrderResponseDTO> getAllOrders() {

        return orderService.getAllOrders();
    }

    @PutMapping("/{orderId}/status")
    public void updateOrderStatus(@PathVariable Long orderId,
                                 @RequestParam String status) {

        orderService.updateOrderStatus(orderId, status);
    }
}
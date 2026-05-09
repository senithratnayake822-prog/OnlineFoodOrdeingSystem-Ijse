package com.Crave.Bite.onlineFoodOrdering.Service;

import com.Crave.Bite.onlineFoodOrdering.dto.OrderResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.PlaceOrderDTO;

import java.util.List;

public interface OrderService {

    OrderResponseDTO placeOrder(PlaceOrderDTO dto, Long userId);

    List<OrderResponseDTO> getOrdersByUser(Long userId);

    List<OrderResponseDTO> getAllOrders();

    void updateOrderStatus(Long orderId, String status);
}
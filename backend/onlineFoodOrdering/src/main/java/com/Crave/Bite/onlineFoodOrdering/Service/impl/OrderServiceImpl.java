package com.Crave.Bite.onlineFoodOrdering.Service.impl;

import com.Crave.Bite.onlineFoodOrdering.dao.*;
import com.Crave.Bite.onlineFoodOrdering.dto.*;
import com.Crave.Bite.onlineFoodOrdering.entities.*;
import com.Crave.Bite.onlineFoodOrdering.exception.DataNotFoundException;
import com.Crave.Bite.onlineFoodOrdering.Service.OrderService;

import com.Crave.Bite.onlineFoodOrdering.util.ObjMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderServiceImpl implements OrderService {

    private final OrderDao orderDao;
    private final OrderItemDao orderItemDao;
    private final CartDao cartDao;
    private final UserDao userDao;
    private final ObjMapper mapper;


    @Override
    public OrderResponseDTO placeOrder(PlaceOrderDTO dto, Long userId) {

        UserEntity user = userDao.findById(userId)
                .orElseThrow(() -> new DataNotFoundException("User not found"));

        CartEntity cart = cartDao.findByUserId(userId)
                .orElseThrow(() -> new DataNotFoundException("Cart not found"));

        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        BigDecimal totalAmount = cart.getItems().stream()
                .map(item -> item.getFoodItem().getPrice()
                        .multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        OrderEntity order = new OrderEntity();
        order.setUser(user);
        order.setDeliveryAddress(dto.getDeliveryAddress());
        order.setTotalAmount(totalAmount);
        order.setStatus(OrderStatus.PLACED);

        orderDao.save(order);

        for (CartItemEntity cartItem : cart.getItems()) {

            OrderItemEntity orderItem = new OrderItemEntity();
            orderItem.setOrder(order);
            orderItem.setFoodItem(cartItem.getFoodItem());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPriceAtOrder(cartItem.getFoodItem().getPrice());

            orderItemDao.save(orderItem);
        }

        cart.getItems().clear();

        return mapper.toOrderResponseDTO(order);
    }

    @Override
    public List<OrderResponseDTO> getOrdersByUser(Long userId) {

        List<OrderEntity> orders = orderDao.findByUserId(userId);

        return mapper.toOrderResponseDTOList(orders);
    }

    @Override
    public List<OrderResponseDTO> getAllOrders() {

        return mapper.toOrderResponseDTOList(orderDao.findAll());
    }

    @Override
    public void updateOrderStatus(Long orderId, String status) {

        OrderEntity order = orderDao.findById(orderId)
                .orElseThrow(() -> new DataNotFoundException("Order not found"));

        order.setStatus(OrderStatus.valueOf(status));
    }
}
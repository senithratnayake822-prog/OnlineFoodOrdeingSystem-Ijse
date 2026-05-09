package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class OrderItemResponseDTO {

    private Long orderItemId;

    private Long foodItemId;

    private String foodName;

    private BigDecimal price;

    private Integer quantity;

    private BigDecimal subtotal;
}
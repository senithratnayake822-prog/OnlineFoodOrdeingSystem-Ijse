package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class CartResponseDTO {

    private Long cartId;

    private Long userId;

    private List<CartItemResponseDTO> items;

    private BigDecimal totalAmount;
}
package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class FoodItemResponseDTO {

    private Long id;

    private String name;

    private BigDecimal price;

    private String status;

    private Long categoryId;

    private String categoryName;
}
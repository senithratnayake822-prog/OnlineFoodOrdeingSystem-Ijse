package com.Crave.Bite.onlineFoodOrdering.dto;

import com.Crave.Bite.onlineFoodOrdering.entities.FoodStatus;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FoodItemRequestDTO {

    private String name;

    private BigDecimal price;

    private FoodStatus status;

    private Long categoryId;
}
package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateCartItemDTO {

    private Long cartItemId;

    private Integer quantity;
}
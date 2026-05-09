package com.Crave.Bite.onlineFoodOrdering.Service;

import java.util.List;
import com.Crave.Bite.onlineFoodOrdering.dto.AddToCartDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.CartItemResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UpdateCartItemDTO;

public interface CartService {

    void addToCart(AddToCartDTO dto, Long userId);

    void updateCartItem(UpdateCartItemDTO dto, Long userId);

    void removeCartItem(Long cartItemId, Long userId);

    List<CartItemResponseDTO> getCartByUser(Long userId);
}
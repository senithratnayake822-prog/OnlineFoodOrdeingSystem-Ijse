package com.Crave.Bite.onlineFoodOrdering.controller;

import com.Crave.Bite.onlineFoodOrdering.dto.*;
import com.Crave.Bite.onlineFoodOrdering.Service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin
public class CartController {

    private final CartService cartService;

    @PostMapping("/items")
    public void addToCart(@RequestBody @Valid AddToCartDTO dto,
                          @RequestParam Long userId) {

        cartService.addToCart(dto, userId);
    }

    @PutMapping("/items")
    public void updateCartItem(@RequestBody @Valid UpdateCartItemDTO dto,
                               @RequestParam Long userId) {

        cartService.updateCartItem(dto, userId);
    }

    @DeleteMapping("/items/{cartItemId}")
    public void removeCartItem(@PathVariable Long cartItemId,
                               @RequestParam Long userId) {

        cartService.removeCartItem(cartItemId, userId);
    }

    @GetMapping
    public List<CartItemResponseDTO> getCart(@RequestParam Long userId) {

        return cartService.getCartByUser(userId);
    }
}
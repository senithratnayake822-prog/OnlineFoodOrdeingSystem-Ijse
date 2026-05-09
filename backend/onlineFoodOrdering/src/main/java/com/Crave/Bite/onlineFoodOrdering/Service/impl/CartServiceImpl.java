package com.Crave.Bite.onlineFoodOrdering.Service.impl;

import java.util.List;
import com.Crave.Bite.onlineFoodOrdering.dao.*;
import com.Crave.Bite.onlineFoodOrdering.dto.*;
import com.Crave.Bite.onlineFoodOrdering.entities.*;
import com.Crave.Bite.onlineFoodOrdering.exception.DataNotFoundException;
import com.Crave.Bite.onlineFoodOrdering.Service.CartService;
import com.Crave.Bite.onlineFoodOrdering.util.ObjMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class CartServiceImpl implements CartService {

    private final CartDao cartDao;
    private final CartItemDao cartItemDao;
    private final FoodItemDao foodItemDao;
    private final UserDao userDao;
    private final ObjMapper mapper;

    @Override
    public void addToCart(AddToCartDTO dto, Long userId) {

        UserEntity user = userDao.findById(userId)
                .orElseThrow(() -> new DataNotFoundException("User not found"));

        CartEntity cart = cartDao.findByUserId(userId)
                .orElseGet(() -> {
                    CartEntity newCart = new CartEntity();
                    newCart.setUser(user);
                    return cartDao.save(newCart);
                });

        FoodItemEntity food = foodItemDao.findById(dto.getFoodItemId())
                .orElseThrow(() -> new DataNotFoundException("Food item not found"));

        CartItemEntity existingItem = cartItemDao
                .findByCartIdAndFoodItemId(cart.getId(), food.getId())
                .orElse(null);

        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + dto.getQuantity());
        } else {
            CartItemEntity newItem = new CartItemEntity();
            newItem.setCart(cart);
            newItem.setFoodItem(food);
            newItem.setQuantity(dto.getQuantity());
            cartItemDao.save(newItem);
        }
    }

    @Override
    public void updateCartItem(UpdateCartItemDTO dto, Long userId) {

        CartItemEntity item = cartItemDao.findById(dto.getCartItemId())
                .orElseThrow(() -> new DataNotFoundException("Cart item not found"));

        if (!item.getCart().getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        if (dto.getQuantity() <= 0) {
            cartItemDao.delete(item);
        } else {
            item.setQuantity(dto.getQuantity());
        }
    }

    @Override
    public void removeCartItem(Long cartItemId, Long userId) {

        CartItemEntity item = cartItemDao.findById(cartItemId)
                .orElseThrow(() -> new DataNotFoundException("Cart item not found"));

        // 🔐 Ensure ownership
        if (!item.getCart().getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        cartItemDao.delete(item);
    }

    @Override
    public List<CartItemResponseDTO> getCartByUser(Long userId) {

        CartEntity cart = cartDao.findByUserId(userId)
                .orElseThrow(() -> new DataNotFoundException("Cart not found"));

        return mapper.toCartItemResponseDTOList(cart.getItems());
    }
}
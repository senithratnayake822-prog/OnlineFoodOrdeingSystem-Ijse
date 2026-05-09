package com.Crave.Bite.onlineFoodOrdering.util;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.springframework.stereotype.Component;

import com.Crave.Bite.onlineFoodOrdering.dto.CartItemResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.CategoryRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.CategoryResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UserRegisterDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UserResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.OrderResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.OrderItemResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.entities.CartItemEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.CategoryEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.FoodItemEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.UserEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.OrderEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.OrderItemEntity;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class ObjMapper {

    private final ModelMapper modelMapper;


    public UserEntity toUserEntity(UserRegisterDTO dto) {
        return modelMapper.map(dto, UserEntity.class);
    }

    public UserResponseDTO toUserResponseDTO(UserEntity entity) {
        UserResponseDTO dto = modelMapper.map(entity, UserResponseDTO.class);
        dto.setRole(entity.getRole().name());
        return dto;
    }

    public List<UserResponseDTO> toUserResponseDTOList(List<UserEntity> list) {
        return modelMapper.map(list,
                new TypeToken<List<UserResponseDTO>>() {}.getType());
    }


    public CategoryEntity toCategoryEntity(CategoryRequestDTO dto) {
        return modelMapper.map(dto, CategoryEntity.class);
    }

    public CategoryResponseDTO toCategoryResponseDTO(CategoryEntity entity) {
        return modelMapper.map(entity, CategoryResponseDTO.class);
    }

    public List<CategoryResponseDTO> toCategoryResponseDTOList(List<CategoryEntity> list) {
        return modelMapper.map(list,
                new TypeToken<List<CategoryResponseDTO>>() {}.getType());
    }


    public FoodItemEntity toFoodItemEntity(FoodItemRequestDTO dto) {
        return modelMapper.map(dto, FoodItemEntity.class);
    }

    public FoodItemResponseDTO toFoodItemResponseDTO(FoodItemEntity entity) {
        FoodItemResponseDTO dto = modelMapper.map(entity, FoodItemResponseDTO.class);

        if (entity.getCategory() != null) {
            dto.setCategoryId(entity.getCategory().getId());
            dto.setCategoryName(entity.getCategory().getName());
        }

        if (entity.getStatus() != null) {
            dto.setStatus(entity.getStatus().name());
        }

        return dto;
    }

    public List<FoodItemResponseDTO> toFoodItemResponseDTOList(List<FoodItemEntity> list) {
        return modelMapper.map(list,
                new TypeToken<List<FoodItemResponseDTO>>() {}.getType());
    }


public CartItemResponseDTO toCartItemResponseDTO(CartItemEntity entity) {

    return CartItemResponseDTO.builder()
            .cartItemId(entity.getId())
            .foodItemId(entity.getFoodItem().getId())
            .foodName(entity.getFoodItem().getName())
            .price(entity.getFoodItem().getPrice())
            .quantity(entity.getQuantity())
            .subtotal(
                    entity.getFoodItem().getPrice()
                            .multiply(java.math.BigDecimal.valueOf(entity.getQuantity()))
            )
            .build();
}

    public List<CartItemResponseDTO> toCartItemResponseDTOList(List<CartItemEntity> list) {
        return modelMapper.map(list,
                new TypeToken<List<CartItemResponseDTO>>() {}.getType());
    }


    public OrderResponseDTO toOrderResponseDTO(OrderEntity entity) {

    List<OrderItemResponseDTO> items = entity.getItems().stream()
            .map(this::toOrderItemResponseDTO)
            .toList();

    return OrderResponseDTO.builder()
            .orderId(entity.getId())
            .userId(entity.getUser().getId())
            .deliveryAddress(entity.getDeliveryAddress())
            .totalAmount(entity.getTotalAmount())
            .status(entity.getStatus().name())
            .createdAt(entity.getCreatedAt())
            .items(items)
            .build();
}

    public List<OrderResponseDTO> toOrderResponseDTOList(List<OrderEntity> list) {
        return list.stream()
                .map(this::toOrderResponseDTO)
                .toList();
    }

    public OrderItemResponseDTO toOrderItemResponseDTO(OrderItemEntity entity) {
        return OrderItemResponseDTO.builder()
                .orderItemId(entity.getId())
                .foodItemId(entity.getFoodItem().getId())
                .foodName(entity.getFoodItem().getName())
                .price(entity.getPriceAtOrder())
                .quantity(entity.getQuantity())
                .subtotal(
                        entity.getPriceAtOrder()
                                .multiply(java.math.BigDecimal.valueOf(entity.getQuantity()))
                )
                .build();
    }
}
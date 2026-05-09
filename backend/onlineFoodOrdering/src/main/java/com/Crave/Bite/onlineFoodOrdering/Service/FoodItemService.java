package com.Crave.Bite.onlineFoodOrdering.Service;

import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemResponseDTO;

import java.util.List;

public interface FoodItemService {

    void saveFoodItem(FoodItemRequestDTO dto);

    FoodItemResponseDTO getSelectedFoodItem(Long foodItemId);

    List<FoodItemResponseDTO> getAllFoodItems();

    List<FoodItemResponseDTO> getFoodItemsByCategory(Long categoryId);

    void deleteFoodItem(Long foodItemId);

    void updateFoodItem(Long foodItemId, FoodItemRequestDTO updatedFoodItem);
}
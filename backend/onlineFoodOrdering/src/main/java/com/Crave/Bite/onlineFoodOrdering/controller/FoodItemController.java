package com.Crave.Bite.onlineFoodOrdering.controller;

import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.Service.FoodItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food-items")
@RequiredArgsConstructor
@CrossOrigin
public class FoodItemController {

    private final FoodItemService foodItemService;

    @PostMapping
    public void createFoodItem(@RequestBody @Valid FoodItemRequestDTO dto) {
        foodItemService.saveFoodItem(dto);
    }

    @GetMapping
    public List<FoodItemResponseDTO> getAllFoodItems() {
        return foodItemService.getAllFoodItems();
    }

    @GetMapping("/{id}")
    public FoodItemResponseDTO getFoodItem(@PathVariable Long id) {
        return foodItemService.getSelectedFoodItem(id);
    }

    @GetMapping("/category/{categoryId}")
    public List<FoodItemResponseDTO> getByCategory(@PathVariable Long categoryId) {
        return foodItemService.getFoodItemsByCategory(categoryId);
    }

    @PutMapping("/{id}")
    public void updateFoodItem(@PathVariable Long id,
                                @RequestBody @Valid FoodItemRequestDTO dto) {
        foodItemService.updateFoodItem(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteFoodItem(@PathVariable Long id) {
        foodItemService.deleteFoodItem(id);
    }
}
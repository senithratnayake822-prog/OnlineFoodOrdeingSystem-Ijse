package com.Crave.Bite.onlineFoodOrdering.Service.impl;

import com.Crave.Bite.onlineFoodOrdering.dao.CategoryDao;
import com.Crave.Bite.onlineFoodOrdering.dao.FoodItemDao;
import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.FoodItemResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.entities.CategoryEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.FoodItemEntity;
import com.Crave.Bite.onlineFoodOrdering.exception.DataNotFoundException;
import com.Crave.Bite.onlineFoodOrdering.Service.FoodItemService;

import com.Crave.Bite.onlineFoodOrdering.util.ObjMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FoodItemServiceImpl implements FoodItemService {

    private final FoodItemDao foodItemDao;
    private final CategoryDao categoryDao;
    private final ObjMapper mapper;

    @Override
    public void saveFoodItem(FoodItemRequestDTO dto) {

        CategoryEntity category = categoryDao.findById(dto.getCategoryId())
                .orElseThrow(() -> new DataNotFoundException("Category not found"));

        FoodItemEntity entity = mapper.toFoodItemEntity(dto);

        entity.setCategory(category);

        foodItemDao.save(entity);
    }

    @Override
    public FoodItemResponseDTO getSelectedFoodItem(Long foodItemId) {

        FoodItemEntity entity = foodItemDao.findById(foodItemId)
                .orElseThrow(() -> new DataNotFoundException("Food item not found"));

        return mapper.toFoodItemResponseDTO(entity);
    }

    @Override
    public List<FoodItemResponseDTO> getAllFoodItems() {

        return mapper.toFoodItemResponseDTOList(foodItemDao.findAll());
    }

    @Override
    public List<FoodItemResponseDTO> getFoodItemsByCategory(Long categoryId) {

        // Optional: validate category exists
        if (!categoryDao.existsById(categoryId)) {
            throw new DataNotFoundException("Category not found");
        }

        List<FoodItemEntity> list = foodItemDao.findByCategoryId(categoryId);

        return mapper.toFoodItemResponseDTOList(list);
    }

    @Override
    public void deleteFoodItem(Long foodItemId) {

        FoodItemEntity entity = foodItemDao.findById(foodItemId)
                .orElseThrow(() -> new DataNotFoundException("Food item not found"));

        foodItemDao.delete(entity);
    }

    @Override
    public void updateFoodItem(Long foodItemId, FoodItemRequestDTO updatedFoodItem) {

        FoodItemEntity entity = foodItemDao.findById(foodItemId)
                .orElseThrow(() -> new DataNotFoundException("Food item not found"));

        CategoryEntity category = categoryDao.findById(updatedFoodItem.getCategoryId())
                .orElseThrow(() -> new DataNotFoundException("Category not found"));

        entity.setName(updatedFoodItem.getName());
        entity.setPrice(updatedFoodItem.getPrice());
        entity.setStatus(updatedFoodItem.getStatus());
        entity.setCategory(category);
    }
}
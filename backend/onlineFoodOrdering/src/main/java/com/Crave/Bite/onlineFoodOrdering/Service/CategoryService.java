package com.Crave.Bite.onlineFoodOrdering.Service;

import com.Crave.Bite.onlineFoodOrdering.dto.CategoryRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.CategoryResponseDTO;

import java.util.List;

public interface CategoryService {

    void saveCategory(CategoryRequestDTO dto);

    CategoryResponseDTO getSelectedCategory(Long categoryId);

    List<CategoryResponseDTO> getAllCategories();

    void deleteCategory(Long categoryId);

    void updateCategory(Long categoryId, CategoryRequestDTO updatedCategory);
}
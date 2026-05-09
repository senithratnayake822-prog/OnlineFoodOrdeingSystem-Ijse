package com.Crave.Bite.onlineFoodOrdering.Service.impl;

import com.Crave.Bite.onlineFoodOrdering.dao.CategoryDao;
import com.Crave.Bite.onlineFoodOrdering.dto.CategoryRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.CategoryResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.entities.CategoryEntity;
import com.Crave.Bite.onlineFoodOrdering.exception.DataNotFoundException;
import com.Crave.Bite.onlineFoodOrdering.Service.CategoryService;

import com.Crave.Bite.onlineFoodOrdering.util.ObjMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryDao categoryDao;
    private final ObjMapper mapper;

    @Override
    public void saveCategory(CategoryRequestDTO dto) {

        CategoryEntity entity = mapper.toCategoryEntity(dto);
        categoryDao.save(entity);
    }

    @Override
    public CategoryResponseDTO getSelectedCategory(Long categoryId) {

        CategoryEntity foundCategory = categoryDao.findById(categoryId)
                .orElseThrow(() -> new DataNotFoundException("Category not found"));

        return mapper.toCategoryResponseDTO(foundCategory);
    }

    @Override
    public List<CategoryResponseDTO> getAllCategories() {

        return mapper.toCategoryResponseDTOList(categoryDao.findAll());
    }

    @Override
    public void deleteCategory(Long categoryId) {

        CategoryEntity foundCategory = categoryDao.findById(categoryId)
                .orElseThrow(() -> new DataNotFoundException("Category not found"));

        categoryDao.delete(foundCategory);
    }

    @Override
    public void updateCategory(Long categoryId, CategoryRequestDTO updatedCategory) {

        CategoryEntity foundCategory = categoryDao.findById(categoryId)
                .orElseThrow(() -> new DataNotFoundException("Category not found"));

        foundCategory.setName(updatedCategory.getName());
    }
}
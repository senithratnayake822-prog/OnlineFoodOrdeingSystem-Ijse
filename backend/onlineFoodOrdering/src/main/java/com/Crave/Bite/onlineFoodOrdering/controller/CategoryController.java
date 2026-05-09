package com.Crave.Bite.onlineFoodOrdering.controller;

import com.Crave.Bite.onlineFoodOrdering.dto.CategoryRequestDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.CategoryResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.Service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@CrossOrigin
public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping
    public void createCategory(@RequestBody CategoryRequestDTO dto) {
        categoryService.saveCategory(dto);
    }

    @GetMapping
    public List<CategoryResponseDTO> getAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/{id}")
    public CategoryResponseDTO getCategory(@PathVariable Long id) {
        return categoryService.getSelectedCategory(id);
    }

    @PutMapping("/{id}")
    public void updateCategory(@PathVariable Long id,
                               @RequestBody CategoryRequestDTO dto) {
        categoryService.updateCategory(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
    }
}
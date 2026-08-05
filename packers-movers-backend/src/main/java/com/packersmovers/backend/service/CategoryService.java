package com.packersmovers.backend.service;

import com.packersmovers.backend.entity.Category;
import com.packersmovers.backend.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public List<Category> getActiveCategories() {
        return categoryRepository.findByActiveTrue();
    }

    public Optional<Category> getCategoryById(String id) {
        return categoryRepository.findById(id);
    }

    public Category createCategory(Category category) {
        if (category.getId() == null || category.getId().isBlank()) {
            category.setId("cat-" + (100 + new Random().nextInt(900)));
        }
        return categoryRepository.save(category);
    }

    public Category updateCategory(String id, Category categoryUpdates) {
        return categoryRepository.findById(id).map(existing -> {
            if (categoryUpdates.getName() != null) existing.setName(categoryUpdates.getName());
            if (categoryUpdates.getDescription() != null) existing.setDescription(categoryUpdates.getDescription());
            existing.setActive(categoryUpdates.isActive());
            return categoryRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Category not found with id " + id));
    }

    public void deleteCategory(String id) {
        categoryRepository.deleteById(id);
    }
}

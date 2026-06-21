package com.vehiclerental.service;

import com.vehiclerental.entity.Category;
import com.vehiclerental.exception.ResourceNotFoundException;
import com.vehiclerental.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    @Transactional
    public Category create(String name, String description) {
        Category cat = new Category();
        cat.setName(name);
        cat.setDescription(description);
        return categoryRepository.save(cat);
    }

    @Transactional
    public Category update(Long id, String name, String description) {
        Category cat = getById(id);
        if (name != null) cat.setName(name);
        if (description != null) cat.setDescription(description);
        return categoryRepository.save(cat);
    }

    @Transactional
    public void delete(Long id) {
        categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        categoryRepository.deleteById(id);
    }
}

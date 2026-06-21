package com.vehiclerental.controller;

import com.vehiclerental.dto.response.ApiResponse;
import com.vehiclerental.entity.Category;
import com.vehiclerental.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping("/api/categories")
    public ResponseEntity<ApiResponse<List<Category>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success("Categories", categoryService.getAllCategories()));
    }

    @GetMapping("/api/categories/{id}")
    public ResponseEntity<ApiResponse<Category>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Category", categoryService.getById(id)));
    }

    @PostMapping("/api/admin/categories")
    public ResponseEntity<ApiResponse<Category>> create(@RequestBody Map<String, String> body) {
        Category cat = categoryService.create(body.get("name"), body.get("description"));
        return ResponseEntity.ok(ApiResponse.success("Category created", cat));
    }

    @PutMapping("/api/admin/categories/{id}")
    public ResponseEntity<ApiResponse<Category>> update(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Category cat = categoryService.update(id, body.get("name"), body.get("description"));
        return ResponseEntity.ok(ApiResponse.success("Category updated", cat));
    }

    @DeleteMapping("/api/admin/categories/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        categoryService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Category deleted", null));
    }
}

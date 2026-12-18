package com.tour.booking.controller;

import com.tour.booking.document.Category;
import com.tour.booking.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryRepository categoryRepository;

    @GetMapping
    public List<Category> list() {
        return categoryRepository.findAll();
    }

    @PostMapping
    public Category create(@RequestBody Category cat) {
        if (cat.getId() == null || cat.getId().isBlank()) {
            cat.setId("cat-" + System.currentTimeMillis());
        }
        return categoryRepository.save(cat);
    }

    @PutMapping("/{id}")
    public Category update(@PathVariable String id, @RequestBody Category cat) {
        cat.setId(id);
        return categoryRepository.save(cat);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        categoryRepository.deleteById(id);
    }
}

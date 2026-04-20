package com.example.todo.controller;

import com.example.todo.common.Result;
import com.example.todo.entity.Category;
import com.example.todo.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public Result<List<Category>> findAll() {
        return Result.success(categoryService.findAll());
    }

    @PostMapping("/create")
    public Result<Void> create(@RequestBody Category category) {
        categoryService.create(category);
        return Result.success();
    }

    @PostMapping("/update")
    public Result<Void> update(@RequestBody Category category) {
        categoryService.update(category);
        return Result.success();
    }

    @PostMapping("/delete")
    public Result<Void> delete(@RequestBody Map<String, Long> body) {
        categoryService.delete(body.get("id"));
        return Result.success();
    }
}
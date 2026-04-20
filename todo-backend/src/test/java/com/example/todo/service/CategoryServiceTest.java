package com.example.todo.service;

import com.example.todo.entity.Category;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class CategoryServiceTest {

    @Autowired
    private CategoryService categoryService;

    @Test
    void create_and_findAll() {
        Category c = new Category();
        c.setName("工作");
        c.setColor("#f44336");
        categoryService.create(c);

        List<Category> list = categoryService.findAll();
        assertThat(list).anyMatch(cat -> "工作".equals(cat.getName()));
    }

    @Test
    void update_changesName() {
        Category c = new Category();
        c.setName("学习");
        c.setColor("#2196f3");
        categoryService.create(c);

        c.setName("学习-修改后");
        categoryService.update(c);

        List<Category> list = categoryService.findAll();
        assertThat(list).anyMatch(cat -> "学习-修改后".equals(cat.getName()));
    }

    @Test
    void delete_removesCategory() {
        Category c = new Category();
        c.setName("临时分类");
        c.setColor("#4caf50");
        categoryService.create(c);
        Long id = c.getId();

        categoryService.delete(id);

        List<Category> list = categoryService.findAll();
        assertThat(list).noneMatch(cat -> cat.getId().equals(id));
    }
}

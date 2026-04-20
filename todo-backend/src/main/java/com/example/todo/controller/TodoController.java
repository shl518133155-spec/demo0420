package com.example.todo.controller;

import com.example.todo.common.PageResult;
import com.example.todo.common.Result;
import com.example.todo.dto.TodoQueryParam;
import com.example.todo.entity.Todo;
import com.example.todo.service.TodoService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {

    private final TodoService todoService;

    @GetMapping
    public Result<PageResult<Todo>> findPage(TodoQueryParam param) {
        return Result.success(todoService.findPage(param));
    }

    @GetMapping("/{id}")
    public Result<Todo> findById(@PathVariable Long id) {
        return Result.success(todoService.findById(id));
    }

    @PostMapping("/create")
    public Result<Void> create(@RequestBody Todo todo) {
        todoService.create(todo);
        return Result.success();
    }

    @PostMapping("/update")
    public Result<Void> update(@RequestBody Todo todo) {
        todoService.update(todo);
        return Result.success();
    }

    @PostMapping("/delete")
    public Result<Void> delete(@RequestBody Map<String, Long> body) {
        todoService.delete(body.get("id"));
        return Result.success();
    }

    @PostMapping("/updateStatus")
    public Result<Void> updateStatus(@RequestBody Map<String, Object> body) {
        Long id = Long.valueOf(body.get("id").toString());
        Integer status = Integer.valueOf(body.get("status").toString());
        todoService.updateStatus(id, status);
        return Result.success();
    }
}

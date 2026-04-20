package com.example.todo.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.todo.common.PageResult;
import com.example.todo.dto.TodoQueryParam;
import com.example.todo.entity.Todo;
import com.example.todo.mapper.TodoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class TodoService {

    private final TodoMapper todoMapper;

    public PageResult<Todo> findPage(TodoQueryParam param) {
        Page<Todo> page = new Page<>(param.getPage(), param.getPageSize());
        LambdaQueryWrapper<Todo> wrapper = new LambdaQueryWrapper<>();
        if (param.getStatus() != null) wrapper.eq(Todo::getStatus, param.getStatus());
        if (param.getPriority() != null) wrapper.eq(Todo::getPriority, param.getPriority());
        if (param.getCategoryId() != null) wrapper.eq(Todo::getCategoryId, param.getCategoryId());
        if (param.getDueDate() != null) wrapper.eq(Todo::getDueDate, param.getDueDate());
        if ("due_date".equals(param.getSortBy())) {
            if ("desc".equals(param.getSortOrder())) wrapper.orderByDesc(Todo::getDueDate);
            else wrapper.orderByAsc(Todo::getDueDate);
        } else {
            wrapper.orderByDesc(Todo::getCreatedAt);
        }
        todoMapper.selectPage(page, wrapper);
        return new PageResult<>(page.getRecords(), page.getTotal(),
                (int) page.getCurrent(), (int) page.getSize());
    }

    public Todo findById(Long id) {
        return todoMapper.selectById(id);
    }

    public void create(Todo todo) {
        todo.setCreatedAt(LocalDateTime.now());
        todo.setUpdatedAt(LocalDateTime.now());
        if (todo.getStatus() == null) todo.setStatus(0);
        if (todo.getPriority() == null) todo.setPriority(1);
        todoMapper.insert(todo);
    }

    public void update(Todo todo) {
        todo.setUpdatedAt(LocalDateTime.now());
        todoMapper.updateById(todo);
    }

    public void updateStatus(Long id, Integer status) {
        LambdaUpdateWrapper<Todo> wrapper = new LambdaUpdateWrapper<>();
        wrapper.eq(Todo::getId, id)
               .set(Todo::getStatus, status)
               .set(Todo::getUpdatedAt, LocalDateTime.now());
        todoMapper.update(null, wrapper);
    }

    public void delete(Long id) {
        todoMapper.deleteById(id);
    }
}

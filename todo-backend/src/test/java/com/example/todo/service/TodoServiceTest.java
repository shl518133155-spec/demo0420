package com.example.todo.service;

import com.example.todo.common.PageResult;
import com.example.todo.dto.TodoQueryParam;
import com.example.todo.entity.Todo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class TodoServiceTest {

    @Autowired
    private TodoService todoService;

    private Todo buildTodo(String title, int priority) {
        Todo t = new Todo();
        t.setTitle(title);
        t.setPriority(priority);
        t.setStatus(0);
        return t;
    }

    @Test
    void create_and_findById() {
        Todo t = buildTodo("写单元测试", 2);
        todoService.create(t);
        assertThat(t.getId()).isNotNull();
        assertThat(todoService.findById(t.getId()).getTitle()).isEqualTo("写单元测试");
    }

    @Test
    void findPage_defaultPagination() {
        for (int i = 0; i < 15; i++) todoService.create(buildTodo("任务" + i, 1));
        TodoQueryParam param = new TodoQueryParam();
        param.setPage(1);
        param.setPageSize(10);
        PageResult<Todo> result = todoService.findPage(param);
        assertThat(result.getList()).hasSize(10);
        assertThat(result.getTotal()).isGreaterThanOrEqualTo(15);
    }

    @Test
    void findPage_filterByStatus() {
        Todo t = buildTodo("已完成", 1);
        t.setStatus(1);
        todoService.create(t);
        todoService.create(buildTodo("待办", 1));
        TodoQueryParam param = new TodoQueryParam();
        param.setPage(1);
        param.setPageSize(10);
        param.setStatus(1);
        PageResult<Todo> result = todoService.findPage(param);
        assertThat(result.getList()).allMatch(todo -> todo.getStatus() == 1);
    }

    @Test
    void updateStatus_changesStatus() {
        Todo t = buildTodo("切换", 1);
        todoService.create(t);
        todoService.updateStatus(t.getId(), 1);
        assertThat(todoService.findById(t.getId()).getStatus()).isEqualTo(1);
    }

    @Test
    void delete_removesTodo() {
        Todo t = buildTodo("删除", 0);
        todoService.create(t);
        Long id = t.getId();
        todoService.delete(id);
        assertThat(todoService.findById(id)).isNull();
    }
}

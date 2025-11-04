package com.example.Helloworld.service;

import com.example.Helloworld.models.Todo;
import com.example.Helloworld.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {
    @Autowired
    private TodoRepository todoRepository;

    public Todo createTodo(Todo todo) {

        return todoRepository.save(todo);

    }

    public Todo getTodoById(Long id)
    {
        return todoRepository.findById(id).orElseThrow(()->new RuntimeException("Todo not Found"));
    }

    public Page<Todo> getAllTodosPages(int page , int Size)
    {
        Pageable pageable  = PageRequest.of(page, Size);
        return todoRepository.findAll(pageable);
    }

    public List<Todo> getTodos()
    {
        return todoRepository.findAll();
    }
    public Todo updateTodo(Todo todo)
    {
        return todoRepository.save(todo);
    }
    public void deleteTodoById(Long id)
    {
        todoRepository.delete(getTodoById(id));
    }
    public void deleteTodo(Todo todo)
    {
        todoRepository.delete(todo);
    }
}

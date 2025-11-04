package com.example.Helloworld.Controller;

import com.example.Helloworld.models.Todo;
import com.example.Helloworld.service.TodoService;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/todo")
@CrossOrigin(origins = {"http://127.0.0.1:5500", "http://localhost:5500"}, allowCredentials = "true")
@Slf4j
public class TodoController {

    @Autowired
    private TodoService todoService;

    // -------------------- GET BY ID --------------------
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Todo Retrieved Successfully"),
            @ApiResponse(responseCode = "404", description = "Todo not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<?> getTodoById(@PathVariable long id) {
        try {
            Todo todo = todoService.getTodoById(id);
            return ResponseEntity.ok(todo);
        } catch (RuntimeException ex) {
            log.error("Todo not found with ID {}", id, ex);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Todo not found with ID: " + id);
        }
    }

    // -------------------- GET ALL --------------------
    @GetMapping
    public ResponseEntity<List<Todo>> getTodos() {
        List<Todo> todos = todoService.getTodos();
        return ResponseEntity.ok(todos);
    }

    // -------------------- PAGINATION --------------------
    @GetMapping("/page")
    public ResponseEntity<Page<Todo>> getTodosPaged(@RequestParam int page, @RequestParam int size) {
        return ResponseEntity.ok(todoService.getAllTodosPages(page, size));
    }

    // -------------------- CREATE TODO --------------------
    // (Frontend must POST to /api/v1/todo — not /create)

    @PostMapping
    public ResponseEntity<Todo> createTodo(@RequestBody Todo todo) {
        Todo createdTodo = todoService.createTodo(todo);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdTodo);
    }

    // -------------------- UPDATE TODO --------------------
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTodoById(@PathVariable long id, @RequestBody Todo todo) {
        try {
            todo.setId(id);
            Todo updatedTodo = todoService.updateTodo(todo);
            return ResponseEntity.ok(updatedTodo);
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Todo not found");
        }
    }

    // -------------------- DELETE TODO --------------------
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTodoById(@PathVariable long id) {
        try {
            todoService.deleteTodoById(id);
            return ResponseEntity.ok("Todo deleted successfully");
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Todo not found");
        }
    }
}

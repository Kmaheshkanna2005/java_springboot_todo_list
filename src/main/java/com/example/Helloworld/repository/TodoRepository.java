package com.example.Helloworld.repository;

import com.example.Helloworld.models.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

//CRUD operation
public interface TodoRepository extends JpaRepository<Todo,Long> {

}

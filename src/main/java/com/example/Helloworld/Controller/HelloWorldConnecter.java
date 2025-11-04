package com.example.Helloworld.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/todo")
public class HelloWorldConnecter {
    @GetMapping("/hello")
    String sayHelloWorld()
    {
        return "Hello World!";
    }

}

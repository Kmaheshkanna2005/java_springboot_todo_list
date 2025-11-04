package com.example.Helloworld.service;

import com.example.Helloworld.models.User;
import com.example.Helloworld.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;



@Service
public class UserService {
    @Autowired
    private UserRepository UserRepository;

    public User createUser(User User) {

        return UserRepository.save(User);

    }

    public User getUserById(Long id) {
        return UserRepository.findById(id).orElseThrow(() -> new RuntimeException("User not Found"));
    }
}


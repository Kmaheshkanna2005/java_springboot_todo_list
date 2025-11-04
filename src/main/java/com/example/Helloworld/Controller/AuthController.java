package com.example.Helloworld.Controller;

import ch.qos.logback.core.util.COWArrayList;
import com.example.Helloworld.models.User;
import com.example.Helloworld.repository.UserRepository;
import com.example.Helloworld.service.UserService;
import com.example.Helloworld.utils.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthController {
    private final UserService userService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> registerUser(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = passwordEncoder.encode(body.get("password"));

        if (userRepository.findByEmail(email).isPresent()) {
            return new ResponseEntity<>(Map.of("message", "Email already exists"), HttpStatus.CONFLICT);
        }

        userService.createUser(User.builder().email(email).password(password).build());
        return new ResponseEntity<>(Map.of("message", "Successfully Registered"), HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> body)
    {
        String email = body.get("email");
        String password = body.get("password");

        var UserOptional = userRepository.findByEmail(email);
        if(UserOptional.isEmpty())
        {
            return new ResponseEntity<>("User not Register",HttpStatus.UNAUTHORIZED);
        }
        User user = UserOptional.get();
        if(!passwordEncoder.matches(password, user.getPassword()))
        {
            return new ResponseEntity<>("Invaild User",HttpStatus.UNAUTHORIZED);
        }
        String token = jwtUtil.generateToken(email);
        return ResponseEntity.ok(Map.of("token",token));
    }
}



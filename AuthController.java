package com.hexaware.cmis.controller;

import com.hexaware.cmis.model.User;
import com.hexaware.cmis.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Allows your HTML to talk to this Java code
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        // Requirement 1.0: Check if email already exists 
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.status(409).body(Map.of(
                "message", "User is already registered. Please login to the application."
            ));
        }
        
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "User registered successfully"));
    }
}
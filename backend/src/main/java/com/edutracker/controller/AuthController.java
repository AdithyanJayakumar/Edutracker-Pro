package com.edutracker.controller;

import com.edutracker.dto.ApiResponse;
import com.edutracker.dto.LoginRequest;
import com.edutracker.entity.User;
import com.edutracker.service.AuthService;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> login(@RequestBody LoginRequest request) {
        try {
            Map<String, Object> user = authService.login(request.getUsername(), request.getPassword());
            if (user != null) {
                return ResponseEntity.ok(new ApiResponse<>(true, user));
            } else {
                return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Invalid credentials"));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Login failed"));
        }
    }
}
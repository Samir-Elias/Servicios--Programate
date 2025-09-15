package com.programate.controller;

import com.programate.dto.AuthRequest;
import com.programate.dto.AuthResponse;
import com.programate.dto.BusinessRegistrationRequest;
import com.programate.model.Business;
import com.programate.model.User;
import com.programate.service.AuthService;
import com.programate.service.BusinessService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private BusinessService businessService;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody AuthRequest loginRequest) {
        try {
            String token = authService.authenticateUser(loginRequest.getEmail(), loginRequest.getPassword());
            User user = authService.getCurrentUser();
            return ResponseEntity.ok(new AuthResponse(token, user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid credentials"));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody AuthRequest signUpRequest) {
        try {
            // Extract additional fields from request if needed
            User user = authService.registerUser(
                signUpRequest.getEmail(),
                signUpRequest.getPassword(),
                "User", // Default first name
                "Name", // Default last name
                null    // No phone initially
            );
            
            String token = authService.authenticateUser(signUpRequest.getEmail(), signUpRequest.getPassword());
            return ResponseEntity.ok(new AuthResponse(token, user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/google")
    public ResponseEntity<?> authenticateWithGoogle(@RequestBody Map<String, String> googleRequest) {
        try {
            String token = authService.authenticateWithGoogle(
                googleRequest.get("googleId"),
                googleRequest.get("email"),
                googleRequest.get("firstName"),
                googleRequest.get("lastName")
            );
            
            User user = authService.getCurrentUser();
            return ResponseEntity.ok(new AuthResponse(token, user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/register-business")
    public ResponseEntity<?> registerBusiness(@Valid @RequestBody BusinessRegistrationRequest businessRequest) {
        try {
            User user = authService.getCurrentUser();
            Business business = businessService.createBusiness(user.getId(), businessRequest);
            return ResponseEntity.ok(Map.of("message", "Business registered successfully", "businessId", business.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/fcm-token")
    public ResponseEntity<?> updateFcmToken(@RequestBody Map<String, String> tokenRequest) {
        try {
            authService.updateFcmToken(tokenRequest.get("fcmToken"));
            return ResponseEntity.ok(Map.of("message", "FCM token updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        try {
            User user = authService.getCurrentUser();
            return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "email", user.getEmail(),
                "firstName", user.getFirstName(),
                "lastName", user.getLastName(),
                "roles", user.getRoles()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

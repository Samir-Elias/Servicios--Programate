package com.programate.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/simple")
@CrossOrigin(origins = "*")
public class SimpleTestController {

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Backend is working!");
    }

    @PostMapping("/login")
    public Map<String, Object> testLogin(@RequestBody Map<String, String> loginRequest) {
        String email = loginRequest.get("email");
        String password = loginRequest.get("password");
        
        // Simular autenticación exitosa para testing
        if ("test@example.com".equals(email) && "password123".equals(password)) {
            return Map.of(
                "token", "test-token-12345",
                "type", "Bearer",
                "id", "test-user-id",
                "email", "test@example.com",
                "firstName", "Test",
                "lastName", "User",
                "roles", new String[]{"USER"}
            );
        } else {
            return Map.of("error", "Invalid credentials");
        }
    }

    @GetMapping("/businesses/verified")
    public Map<String, Object> getVerifiedBusinesses() {
        return Map.of(
            "businesses", new Object[]{
                Map.of(
                    "id", "business-1",
                    "name", "Verdulería Fresca",
                    "description", "Frutas y verduras frescas de la huerta",
                    "businessType", "verduleria",
                    "modules", new String[]{"verduleria"},
                    "isVerified", true,
                    "address", Map.of(
                        "street", "Calle Principal 123",
                        "city", "Ciudad",
                        "state", "Estado"
                    )
                ),
                Map.of(
                    "id", "business-2",
                    "name", "Peluquería Estilo",
                    "description", "Cortes y peinados modernos",
                    "businessType", "peluqueria",
                    "modules", new String[]{"peluqueria"},
                    "isVerified", true,
                    "address", Map.of(
                        "street", "Avenida Central 456",
                        "city", "Ciudad",
                        "state", "Estado"
                    )
                )
            }
        );
    }
}

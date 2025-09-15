package com.programate.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/public")
@CrossOrigin(origins = "*")
public class PublicController {

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Public endpoint working!");
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> loginRequest) {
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

    @GetMapping("/businesses/{id}")
    public Map<String, Object> getBusinessById(@PathVariable String id) {
        Map<String, Object> business = new HashMap<>();
        
        // Datos de ejemplo para business-1 (Verdulería)
        if ("business-1".equals(id)) {
            business.put("id", "business-1");
            business.put("name", "Verdulería Fresca");
            business.put("description", "Frutas y verduras frescas de la huerta");
            business.put("businessType", "verduleria");
            business.put("modules", new String[]{"verduleria"});
            business.put("isVerified", true);
            
            Map<String, String> address = new HashMap<>();
            address.put("street", "Calle Principal 123");
            address.put("city", "Ciudad");
            address.put("state", "Estado");
            business.put("address", address);
            
            Map<String, String> contactInfo = new HashMap<>();
            contactInfo.put("phone", "+54 11 1234-5678");
            contactInfo.put("email", "info@verduleriafresca.com");
            contactInfo.put("whatsapp", "+54 11 1234-5678");
            business.put("contactInfo", contactInfo);
            
            Map<String, Object> settings = new HashMap<>();
            settings.put("timezone", "America/Argentina/Buenos_Aires");
            settings.put("currency", "ARS");
            settings.put("allowOnlineOrders", true);
            settings.put("allowReservations", false);
            settings.put("workingHours", "8:00 - 18:00");
            settings.put("workingDays", new String[]{"Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"});
            business.put("settings", settings);
            
            business.put("createdAt", "2024-01-01T00:00:00Z");
            business.put("updatedAt", "2024-09-15T17:00:00Z");
            business.put("isActive", true);
            
            return business;
        }
        
        // Datos de ejemplo para business-2 (Peluquería)
        if ("business-2".equals(id)) {
            business.put("id", "business-2");
            business.put("name", "Peluquería Estilo");
            business.put("description", "Cortes y peinados modernos");
            business.put("businessType", "peluqueria");
            business.put("modules", new String[]{"peluqueria"});
            business.put("isVerified", true);
            
            Map<String, String> address = new HashMap<>();
            address.put("street", "Avenida Central 456");
            address.put("city", "Ciudad");
            address.put("state", "Estado");
            business.put("address", address);
            
            Map<String, String> contactInfo = new HashMap<>();
            contactInfo.put("phone", "+54 11 8765-4321");
            contactInfo.put("email", "info@peluqueriaestilo.com");
            contactInfo.put("whatsapp", "+54 11 8765-4321");
            business.put("contactInfo", contactInfo);
            
            Map<String, Object> settings = new HashMap<>();
            settings.put("timezone", "America/Argentina/Buenos_Aires");
            settings.put("currency", "ARS");
            settings.put("allowOnlineOrders", false);
            settings.put("allowReservations", true);
            settings.put("workingHours", "9:00 - 19:00");
            settings.put("workingDays", new String[]{"Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"});
            business.put("settings", settings);
            
            business.put("createdAt", "2024-01-01T00:00:00Z");
            business.put("updatedAt", "2024-09-15T17:00:00Z");
            business.put("isActive", true);
            
            return business;
        }
        
        // Negocio no encontrado
        throw new RuntimeException("Business not found");
    }

    @GetMapping("/products/business/{businessId}/module/{moduleType}")
    public Map<String, Object> getProductsByBusinessAndModule(@PathVariable String businessId, @PathVariable String moduleType) {
        // Productos de ejemplo para la verdulería
        if ("business-1".equals(businessId) && "verduleria".equals(moduleType)) {
            return Map.of(
                "products", new Object[]{
                    Map.of(
                        "id", "product-1",
                        "name", "Tomates",
                        "description", "Tomates frescos de la huerta",
                        "price", 150.0,
                        "category", "Verduras",
                        "isAvailable", true,
                        "stockQuantity", 50,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Tomates"},
                        "variants", new Object[]{
                            Map.of("name", "Por kg", "price", 150.0),
                            Map.of("name", "Por bandeja", "price", 300.0)
                        }
                    ),
                    Map.of(
                        "id", "product-2",
                        "name", "Lechuga",
                        "description", "Lechuga fresca y crujiente",
                        "price", 80.0,
                        "category", "Verduras",
                        "isAvailable", true,
                        "stockQuantity", 30,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Lechuga"},
                        "variants", new Object[]{
                            Map.of("name", "Por unidad", "price", 80.0),
                            Map.of("name", "Por kg", "price", 120.0)
                        }
                    ),
                    Map.of(
                        "id", "product-3",
                        "name", "Manzanas",
                        "description", "Manzanas rojas y dulces",
                        "price", 200.0,
                        "category", "Frutas",
                        "isAvailable", true,
                        "stockQuantity", 25,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Manzanas"},
                        "variants", new Object[]{
                            Map.of("name", "Por kg", "price", 200.0),
                            Map.of("name", "Por bolsa", "price", 500.0)
                        }
                    ),
                    Map.of(
                        "id", "product-4",
                        "name", "Bananas",
                        "description", "Bananas maduras y dulces",
                        "price", 180.0,
                        "category", "Frutas",
                        "isAvailable", true,
                        "stockQuantity", 40,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Bananas"},
                        "variants", new Object[]{
                            Map.of("name", "Por kg", "price", 180.0),
                            Map.of("name", "Por docena", "price", 300.0)
                        }
                    ),
                    Map.of(
                        "id", "product-5",
                        "name", "Zanahorias",
                        "description", "Zanahorias frescas y crujientes",
                        "price", 120.0,
                        "category", "Verduras",
                        "isAvailable", true,
                        "stockQuantity", 35,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Zanahorias"},
                        "variants", new Object[]{
                            Map.of("name", "Por kg", "price", 120.0),
                            Map.of("name", "Por bolsa", "price", 200.0)
                        }
                    )
                }
            );
        }
        
        // Productos de ejemplo para la peluquería
        if ("business-2".equals(businessId) && "peluqueria".equals(moduleType)) {
            return Map.of(
                "products", new Object[]{
                    Map.of(
                        "id", "service-1",
                        "name", "Corte de Cabello",
                        "description", "Corte moderno y profesional",
                        "price", 2500.0,
                        "category", "Cortes",
                        "isAvailable", true,
                        "stockQuantity", 999,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Corte"},
                        "variants", new Object[]{
                            Map.of("name", "Corte básico", "price", 2500.0),
                            Map.of("name", "Corte + lavado", "price", 3000.0)
                        }
                    ),
                    Map.of(
                        "id", "service-2",
                        "name", "Peinado",
                        "description", "Peinado para ocasiones especiales",
                        "price", 3500.0,
                        "category", "Peinados",
                        "isAvailable", true,
                        "stockQuantity", 999,
                        "images", new String[]{"https://via.placeholder.com/300x200?text=Peinado"},
                        "variants", new Object[]{
                            Map.of("name", "Peinado simple", "price", 3500.0),
                            Map.of("name", "Peinado elaborado", "price", 4500.0)
                        }
                    )
                }
            );
        }
        
        // No hay productos para este negocio/módulo
        return Map.of("products", new Object[]{});
    }
}
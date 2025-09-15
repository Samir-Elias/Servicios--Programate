package com.programate.controller;

import com.programate.model.Order;
import com.programate.service.AuthService;
import com.programate.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private AuthService authService;

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody Order order) {
        try {
            // Set customer ID from current user
            order.setCustomerId(authService.getCurrentUser().getId());
            Order createdOrder = orderService.createOrder(order);
            return ResponseEntity.ok(createdOrder);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}")
    public ResponseEntity<?> getOrdersByBusiness(@PathVariable String businessId) {
        try {
            List<Order> orders = orderService.getOrdersByBusiness(businessId);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my-orders")
    public ResponseEntity<?> getMyOrders() {
        try {
            String customerId = authService.getCurrentUser().getId();
            List<Order> orders = orderService.getOrdersByCustomer(customerId);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/status/{status}")
    public ResponseEntity<?> getOrdersByStatus(@PathVariable String businessId, @PathVariable Order.OrderStatus status) {
        try {
            List<Order> orders = orderService.getOrdersByStatus(businessId, status);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/pending")
    public ResponseEntity<?> getPendingOrders(@PathVariable String businessId) {
        try {
            List<Order> orders = orderService.getPendingOrders(businessId);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/module/{moduleType}")
    public ResponseEntity<?> getOrdersByModule(@PathVariable String businessId, @PathVariable String moduleType) {
        try {
            List<Order> orders = orderService.getOrdersByModule(businessId, moduleType);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable String id) {
        try {
            Optional<Order> order = orderService.getOrderById(id);
            if (order.isPresent()) {
                return ResponseEntity.ok(order.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/number/{orderNumber}")
    public ResponseEntity<?> getOrderByNumber(@PathVariable String orderNumber) {
        try {
            Optional<Order> order = orderService.getOrderByNumber(orderNumber);
            if (order.isPresent()) {
                return ResponseEntity.ok(order.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable String id, @RequestBody Map<String, String> statusRequest) {
        try {
            Order.OrderStatus status = Order.OrderStatus.valueOf(statusRequest.get("status"));
            Order updatedOrder = orderService.updateOrderStatus(id, status);
            return ResponseEntity.ok(updatedOrder);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateOrder(@PathVariable String id, @RequestBody Order order) {
        try {
            Order updatedOrder = orderService.updateOrder(id, order);
            return ResponseEntity.ok(updatedOrder);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelOrder(@PathVariable String id) {
        try {
            orderService.cancelOrder(id);
            return ResponseEntity.ok(Map.of("message", "Order cancelled successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/date-range")
    public ResponseEntity<?> getOrdersByDateRange(@PathVariable String businessId,
                                                @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
                                                @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        try {
            List<Order> orders = orderService.getOrdersByDateRange(businessId, startDate, endDate);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/scheduled")
    public ResponseEntity<?> getScheduledOrders(@PathVariable String businessId,
                                             @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startTime,
                                             @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endTime) {
        try {
            List<Order> orders = orderService.getScheduledOrders(businessId, startTime, endTime);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/recent")
    public ResponseEntity<?> getRecentOrders(@PathVariable String businessId, @RequestParam(defaultValue = "24") int hours) {
        try {
            List<Order> orders = orderService.getRecentOrders(businessId, hours);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/business/{businessId}/stats")
    public ResponseEntity<?> getOrderStats(@PathVariable String businessId) {
        try {
            Map<String, Object> stats = Map.of(
                "pending", orderService.getOrderCountByStatus(businessId, Order.OrderStatus.PENDING),
                "confirmed", orderService.getOrderCountByStatus(businessId, Order.OrderStatus.CONFIRMED),
                "preparing", orderService.getOrderCountByStatus(businessId, Order.OrderStatus.PREPARING),
                "ready", orderService.getOrderCountByStatus(businessId, Order.OrderStatus.READY),
                "completed", orderService.getOrderCountByStatus(businessId, Order.OrderStatus.COMPLETED),
                "cancelled", orderService.getOrderCountByStatus(businessId, Order.OrderStatus.CANCELLED)
            );
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

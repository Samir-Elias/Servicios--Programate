package com.programate.service;

import com.programate.model.Order;
import com.programate.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private WhatsAppService whatsAppService;

    public Order createOrder(Order order) {
        // Generate order number
        order.setOrderNumber(generateOrderNumber());
        order.setStatus(Order.OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());
        
        // Calculate totals
        calculateOrderTotals(order);
        
        Order savedOrder = orderRepository.save(order);
        
        // Send notifications
        notificationService.sendOrderNotification(savedOrder);
        whatsAppService.sendOrderToWhatsApp(savedOrder);
        
        return savedOrder;
    }

    public List<Order> getOrdersByBusiness(String businessId) {
        return orderRepository.findByBusinessIdAndIsActiveTrueOrderByCreatedAtDesc(businessId);
    }

    public List<Order> getOrdersByCustomer(String customerId) {
        return orderRepository.findByCustomerIdAndIsActiveTrueOrderByCreatedAtDesc(customerId);
    }

    public List<Order> getOrdersByStatus(String businessId, Order.OrderStatus status) {
        return orderRepository.findByBusinessIdAndStatusAndIsActiveTrueOrderByCreatedAtDesc(businessId, status);
    }

    public List<Order> getPendingOrders(String businessId) {
        return orderRepository.findPendingOrdersByBusinessId(businessId);
    }

    public List<Order> getOrdersByModule(String businessId, String moduleType) {
        return orderRepository.findByBusinessIdAndModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(businessId, moduleType);
    }

    public Optional<Order> getOrderById(String id) {
        return orderRepository.findById(id);
    }

    public Optional<Order> getOrderByNumber(String orderNumber) {
        return orderRepository.findByOrderNumberAndIsActiveTrue(orderNumber);
    }

    public Order updateOrderStatus(String id, Order.OrderStatus status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setStatus(status);
        
        if (status == Order.OrderStatus.COMPLETED) {
            order.setCompletedAt(LocalDateTime.now());
        }
        
        Order updatedOrder = orderRepository.save(order);
        
        // Send status update notification
        notificationService.sendOrderStatusUpdate(updatedOrder);
        
        return updatedOrder;
    }

    public Order updateOrder(String id, Order order) {
        Order existingOrder = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        existingOrder.setItems(order.getItems());
        existingOrder.setNotes(order.getNotes());
        existingOrder.setScheduledTime(order.getScheduledTime());
        existingOrder.setDeliveryInfo(order.getDeliveryInfo());
        existingOrder.setPaymentInfo(order.getPaymentInfo());
        existingOrder.setMetadata(order.getMetadata());
        
        // Recalculate totals
        calculateOrderTotals(existingOrder);
        
        return orderRepository.save(existingOrder);
    }

    public void cancelOrder(String id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setStatus(Order.OrderStatus.CANCELLED);
        orderRepository.save(order);
        
        // Send cancellation notification
        notificationService.sendOrderCancellation(order);
    }

    public List<Order> getOrdersByDateRange(String businessId, LocalDateTime startDate, LocalDateTime endDate) {
        return orderRepository.findByBusinessIdAndDateRange(businessId, startDate, endDate);
    }

    public List<Order> getScheduledOrders(String businessId, LocalDateTime startTime, LocalDateTime endTime) {
        return orderRepository.findScheduledOrdersByBusinessId(businessId, startTime, endTime);
    }

    public long getOrderCountByStatus(String businessId, Order.OrderStatus status) {
        return orderRepository.countByBusinessIdAndStatusAndIsActiveTrue(businessId, status);
    }

    public List<Order> getRecentOrders(String businessId, int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return orderRepository.findRecentOrdersByBusinessId(businessId, since);
    }

    private String generateOrderNumber() {
        return "ORD-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }

    private void calculateOrderTotals(Order order) {
        BigDecimal subtotal = BigDecimal.ZERO;
        
        if (order.getItems() != null) {
            for (Order.OrderItem item : order.getItems()) {
                subtotal = subtotal.add(item.getTotalPrice());
            }
        }
        
        order.setSubtotal(subtotal);
        
        // Apply tax (example: 21% VAT)
        BigDecimal taxAmount = subtotal.multiply(new BigDecimal("0.21"));
        order.setTaxAmount(taxAmount);
        
        // Apply discount if any
        BigDecimal discountAmount = order.getDiscountAmount() != null ? order.getDiscountAmount() : BigDecimal.ZERO;
        
        // Calculate total
        BigDecimal total = subtotal.add(taxAmount).subtract(discountAmount);
        order.setTotalAmount(total);
    }
}

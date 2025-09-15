package com.programate.service;

import com.programate.model.Order;
import com.programate.model.User;
import com.programate.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FirebaseService firebaseService;

    public void sendOrderNotification(Order order) {
        // Send notification to business owner
        User businessOwner = userRepository.findById(order.getBusinessId()).orElse(null);
        if (businessOwner != null && businessOwner.getFcmToken() != null) {
            String title = "Nuevo Pedido #" + order.getOrderNumber();
            String body = "Tienes un nuevo pedido de " + order.getModuleType();
            firebaseService.sendPushNotification(businessOwner.getFcmToken(), title, body);
        }

        // Send notification to customer
        User customer = userRepository.findById(order.getCustomerId()).orElse(null);
        if (customer != null && customer.getFcmToken() != null) {
            String title = "Pedido Confirmado";
            String body = "Tu pedido #" + order.getOrderNumber() + " ha sido recibido";
            firebaseService.sendPushNotification(customer.getFcmToken(), title, body);
        }
    }

    public void sendOrderStatusUpdate(Order order) {
        User customer = userRepository.findById(order.getCustomerId()).orElse(null);
        if (customer != null && customer.getFcmToken() != null) {
            String title = "Actualización de Pedido #" + order.getOrderNumber();
            String body = "El estado de tu pedido ha cambiado a: " + getStatusMessage(order.getStatus());
            firebaseService.sendPushNotification(customer.getFcmToken(), title, body);
        }
    }

    public void sendOrderCancellation(Order order) {
        User customer = userRepository.findById(order.getCustomerId()).orElse(null);
        if (customer != null && customer.getFcmToken() != null) {
            String title = "Pedido Cancelado";
            String body = "Tu pedido #" + order.getOrderNumber() + " ha sido cancelado";
            firebaseService.sendPushNotification(customer.getFcmToken(), title, body);
        }
    }

    public void sendPromotionalNotification(String businessId, String title, String message) {
        // Get all users who have ordered from this business
        List<User> users = userRepository.findUsersWithFcmToken();
        
        for (User user : users) {
            if (user.getFcmToken() != null) {
                firebaseService.sendPushNotification(user.getFcmToken(), title, message);
            }
        }
    }

    private String getStatusMessage(Order.OrderStatus status) {
        switch (status) {
            case CONFIRMED:
                return "Confirmado";
            case PREPARING:
                return "En preparación";
            case READY:
                return "Listo para retirar";
            case DELIVERED:
                return "Entregado";
            case COMPLETED:
                return "Completado";
            case CANCELLED:
                return "Cancelado";
            default:
                return "Pendiente";
        }
    }
}

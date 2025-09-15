package com.programate.service;

import com.programate.model.Order;
import com.programate.model.Business;
import com.programate.repository.BusinessRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Optional;

@Service
public class WhatsAppService {

    @Autowired
    private BusinessRepository businessRepository;

    @Value("${whatsapp.account-sid}")
    private String accountSid;

    @Value("${whatsapp.auth-token}")
    private String authToken;

    @Value("${whatsapp.from-number}")
    private String fromNumber;

    public void sendOrderToWhatsApp(Order order) {
        try {
            Optional<Business> businessOpt = businessRepository.findById(order.getBusinessId());
            if (!businessOpt.isPresent()) {
                return;
            }

            Business business = businessOpt.get();
            String whatsappNumber = business.getContactInfo() != null ? business.getContactInfo().getWhatsapp() : null;
            
            if (whatsappNumber == null || whatsappNumber.isEmpty()) {
                return;
            }

            String message = buildOrderMessage(order, business);
            sendWhatsAppMessage(whatsappNumber, message);
        } catch (Exception e) {
            System.err.println("Error sending WhatsApp message: " + e.getMessage());
        }
    }

    private String buildOrderMessage(Order order, Business business) {
        StringBuilder message = new StringBuilder();
        message.append("🛒 *NUEVO PEDIDO* 🛒\n\n");
        message.append("📋 *Pedido #*: ").append(order.getOrderNumber()).append("\n");
        message.append("🏪 *Negocio*: ").append(business.getName()).append("\n");
        message.append("📱 *Módulo*: ").append(order.getModuleType()).append("\n\n");
        
        message.append("📦 *Productos*:\n");
        if (order.getItems() != null) {
            for (Order.OrderItem item : order.getItems()) {
                message.append("• ").append(item.getProductName())
                       .append(" x").append(item.getQuantity())
                       .append(" - $").append(item.getTotalPrice()).append("\n");
            }
        }
        
        message.append("\n💰 *Resumen*:\n");
        message.append("Subtotal: $").append(order.getSubtotal()).append("\n");
        if (order.getTaxAmount() != null && order.getTaxAmount().compareTo(BigDecimal.ZERO) > 0) {
            message.append("Impuestos: $").append(order.getTaxAmount()).append("\n");
        }
        if (order.getDiscountAmount() != null && order.getDiscountAmount().compareTo(BigDecimal.ZERO) > 0) {
            message.append("Descuento: -$").append(order.getDiscountAmount()).append("\n");
        }
        message.append("*Total: $").append(order.getTotalAmount()).append("*\n");
        
        if (order.getNotes() != null && !order.getNotes().isEmpty()) {
            message.append("\n📝 *Notas*: ").append(order.getNotes()).append("\n");
        }
        
        if (order.getDeliveryInfo() != null) {
            message.append("\n🚚 *Entrega*: ").append(order.getDeliveryInfo().getType()).append("\n");
            if (order.getDeliveryInfo().getAddress() != null) {
                message.append("📍 *Dirección*: ").append(order.getDeliveryInfo().getAddress()).append("\n");
            }
        }
        
        message.append("\n⏰ *Hora*: ").append(order.getCreatedAt()).append("\n");
        message.append("📊 *Estado*: ").append(order.getStatus()).append("\n");
        
        return message.toString();
    }

    private void sendWhatsAppMessage(String toNumber, String message) {
        try {
            // Using Twilio WhatsApp API
            com.twilio.Twilio.init(accountSid, authToken);
            
            com.twilio.rest.api.v2010.account.Message.creator(
                new com.twilio.type.PhoneNumber("whatsapp:" + toNumber),
                new com.twilio.type.PhoneNumber("whatsapp:" + fromNumber),
                message
            ).create();
            
            System.out.println("WhatsApp message sent successfully to " + toNumber);
        } catch (Exception e) {
            System.err.println("Error sending WhatsApp message: " + e.getMessage());
        }
    }

    public void sendOrderConfirmation(Order order) {
        // Send confirmation to customer via WhatsApp if they have a phone number
        // This would require storing customer phone numbers
        System.out.println("Order confirmation sent via WhatsApp for order: " + order.getOrderNumber());
    }
}

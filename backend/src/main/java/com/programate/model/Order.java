package com.programate.model;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Document(collection = "orders")
public class Order extends BaseEntity {
    
    @Field("business_id")
    private String businessId;
    
    @Field("customer_id")
    private String customerId;
    
    @Field("module_type")
    private String moduleType;
    
    @Field("order_number")
    private String orderNumber;
    
    @Field("status")
    private OrderStatus status;
    
    @Field("items")
    private List<OrderItem> items;
    
    @Field("subtotal")
    private BigDecimal subtotal;
    
    @Field("tax_amount")
    private BigDecimal taxAmount;
    
    @Field("discount_amount")
    private BigDecimal discountAmount;
    
    @Field("total_amount")
    private BigDecimal totalAmount;
    
    @Field("delivery_info")
    private DeliveryInfo deliveryInfo;
    
    @Field("payment_info")
    private PaymentInfo paymentInfo;
    
    @Field("notes")
    private String notes;
    
    @Field("scheduled_time")
    private LocalDateTime scheduledTime;
    
    @Field("completed_at")
    private LocalDateTime completedAt;
    
    @Field("metadata")
    private Map<String, Object> metadata; // Flexible data for different modules

    // Constructors
    public Order() {}

    public Order(String businessId, String customerId, String moduleType) {
        this.businessId = businessId;
        this.customerId = customerId;
        this.moduleType = moduleType;
        this.status = OrderStatus.PENDING;
    }

    // Getters and Setters
    public String getBusinessId() {
        return businessId;
    }

    public void setBusinessId(String businessId) {
        this.businessId = businessId;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getOrderNumber() {
        return orderNumber;
    }

    public void setOrderNumber(String orderNumber) {
        this.orderNumber = orderNumber;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public List<OrderItem> getItems() {
        return items;
    }

    public void setItems(List<OrderItem> items) {
        this.items = items;
    }

    public BigDecimal getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(BigDecimal subtotal) {
        this.subtotal = subtotal;
    }

    public BigDecimal getTaxAmount() {
        return taxAmount;
    }

    public void setTaxAmount(BigDecimal taxAmount) {
        this.taxAmount = taxAmount;
    }

    public BigDecimal getDiscountAmount() {
        return discountAmount;
    }

    public void setDiscountAmount(BigDecimal discountAmount) {
        this.discountAmount = discountAmount;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public DeliveryInfo getDeliveryInfo() {
        return deliveryInfo;
    }

    public void setDeliveryInfo(DeliveryInfo deliveryInfo) {
        this.deliveryInfo = deliveryInfo;
    }

    public PaymentInfo getPaymentInfo() {
        return paymentInfo;
    }

    public void setPaymentInfo(PaymentInfo paymentInfo) {
        this.paymentInfo = paymentInfo;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public LocalDateTime getScheduledTime() {
        return scheduledTime;
    }

    public void setScheduledTime(LocalDateTime scheduledTime) {
        this.scheduledTime = scheduledTime;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }

    public Map<String, Object> getMetadata() {
        return metadata;
    }

    public void setMetadata(Map<String, Object> metadata) {
        this.metadata = metadata;
    }

    // Enums
    public enum OrderStatus {
        PENDING, CONFIRMED, PREPARING, READY, DELIVERED, COMPLETED, CANCELLED
    }

    // Inner classes
    public static class OrderItem {
        private String productId;
        private String productName;
        private Integer quantity;
        private BigDecimal unitPrice;
        private BigDecimal totalPrice;
        private List<ProductVariant> selectedVariants;
        private Map<String, Object> customizations;

        // Constructors, getters and setters
        public OrderItem() {}

        public OrderItem(String productId, String productName, Integer quantity, BigDecimal unitPrice) {
            this.productId = productId;
            this.productName = productName;
            this.quantity = quantity;
            this.unitPrice = unitPrice;
            this.totalPrice = unitPrice.multiply(BigDecimal.valueOf(quantity));
        }

        public String getProductId() { return productId; }
        public void setProductId(String productId) { this.productId = productId; }
        public String getProductName() { return productName; }
        public void setProductName(String productName) { this.productName = productName; }
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
        public BigDecimal getUnitPrice() { return unitPrice; }
        public void setUnitPrice(BigDecimal unitPrice) { this.unitPrice = unitPrice; }
        public BigDecimal getTotalPrice() { return totalPrice; }
        public void setTotalPrice(BigDecimal totalPrice) { this.totalPrice = totalPrice; }
        public List<ProductVariant> getSelectedVariants() { return selectedVariants; }
        public void setSelectedVariants(List<ProductVariant> selectedVariants) { this.selectedVariants = selectedVariants; }
        public Map<String, Object> getCustomizations() { return customizations; }
        public void setCustomizations(Map<String, Object> customizations) { this.customizations = customizations; }
    }

    public static class DeliveryInfo {
        private String type; // pickup, delivery, dine_in
        private String address;
        private String phone;
        private String instructions;
        private LocalDateTime preferredTime;
        private BigDecimal deliveryFee;

        // Constructors, getters and setters
        public DeliveryInfo() {}

        public String getType() { return type; }
        public void setType(String type) { this.type = type; }
        public String getAddress() { return address; }
        public void setAddress(String address) { this.address = address; }
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        public String getInstructions() { return instructions; }
        public void setInstructions(String instructions) { this.instructions = instructions; }
        public LocalDateTime getPreferredTime() { return preferredTime; }
        public void setPreferredTime(LocalDateTime preferredTime) { this.preferredTime = preferredTime; }
        public BigDecimal getDeliveryFee() { return deliveryFee; }
        public void setDeliveryFee(BigDecimal deliveryFee) { this.deliveryFee = deliveryFee; }
    }

    public static class PaymentInfo {
        private String method; // cash, card, digital_wallet
        private String status;
        private String transactionId;
        private BigDecimal amount;
        private LocalDateTime paidAt;

        // Constructors, getters and setters
        public PaymentInfo() {}

        public String getMethod() { return method; }
        public void setMethod(String method) { this.method = method; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public String getTransactionId() { return transactionId; }
        public void setTransactionId(String transactionId) { this.transactionId = transactionId; }
        public BigDecimal getAmount() { return amount; }
        public void setAmount(BigDecimal amount) { this.amount = amount; }
        public LocalDateTime getPaidAt() { return paidAt; }
        public void setPaidAt(LocalDateTime paidAt) { this.paidAt = paidAt; }
    }

    public static class ProductVariant {
        private String name;
        private String value;
        private BigDecimal priceModifier;

        // Constructors, getters and setters
        public ProductVariant() {}

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getValue() { return value; }
        public void setValue(String value) { this.value = value; }
        public BigDecimal getPriceModifier() { return priceModifier; }
        public void setPriceModifier(BigDecimal priceModifier) { this.priceModifier = priceModifier; }
    }
}

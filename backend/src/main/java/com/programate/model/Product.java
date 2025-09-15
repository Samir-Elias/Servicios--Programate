package com.programate.model;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Document(collection = "products")
public class Product extends BaseEntity {
    
    @Field("business_id")
    private String businessId;
    
    @Field("module_type")
    private String moduleType; // verduleria, peluqueria, etc.
    
    @Field("name")
    private String name;
    
    @Field("description")
    private String description;
    
    @Field("price")
    private BigDecimal price;
    
    @Field("category")
    private String category;
    
    @Field("images")
    private List<String> images;
    
    @Field("variants")
    private List<ProductVariant> variants;
    
    @Field("attributes")
    private Map<String, Object> attributes; // Flexible attributes per module type
    
    @Field("is_available")
    private Boolean isAvailable = true;
    
    @Field("stock_quantity")
    private Integer stockQuantity;
    
    @Field("min_order_quantity")
    private Integer minOrderQuantity = 1;
    
    @Field("max_order_quantity")
    private Integer maxOrderQuantity;
    
    @Field("tags")
    private List<String> tags;

    // Constructors
    public Product() {}

    public Product(String businessId, String moduleType, String name, BigDecimal price) {
        this.businessId = businessId;
        this.moduleType = moduleType;
        this.name = name;
        this.price = price;
    }

    // Getters and Setters
    public String getBusinessId() {
        return businessId;
    }

    public void setBusinessId(String businessId) {
        this.businessId = businessId;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<String> getImages() {
        return images;
    }

    public void setImages(List<String> images) {
        this.images = images;
    }

    public List<ProductVariant> getVariants() {
        return variants;
    }

    public void setVariants(List<ProductVariant> variants) {
        this.variants = variants;
    }

    public Map<String, Object> getAttributes() {
        return attributes;
    }

    public void setAttributes(Map<String, Object> attributes) {
        this.attributes = attributes;
    }

    public Boolean getIsAvailable() {
        return isAvailable;
    }

    public void setIsAvailable(Boolean isAvailable) {
        this.isAvailable = isAvailable;
    }

    public Integer getStockQuantity() {
        return stockQuantity;
    }

    public void setStockQuantity(Integer stockQuantity) {
        this.stockQuantity = stockQuantity;
    }

    public Integer getMinOrderQuantity() {
        return minOrderQuantity;
    }

    public void setMinOrderQuantity(Integer minOrderQuantity) {
        this.minOrderQuantity = minOrderQuantity;
    }

    public Integer getMaxOrderQuantity() {
        return maxOrderQuantity;
    }

    public void setMaxOrderQuantity(Integer maxOrderQuantity) {
        this.maxOrderQuantity = maxOrderQuantity;
    }

    public List<String> getTags() {
        return tags;
    }

    public void setTags(List<String> tags) {
        this.tags = tags;
    }

    // Inner class
    public static class ProductVariant {
        private String name;
        private String value;
        private BigDecimal priceModifier;
        private Boolean isDefault;

        // Constructors, getters and setters
        public ProductVariant() {}

        public ProductVariant(String name, String value, BigDecimal priceModifier) {
            this.name = name;
            this.value = value;
            this.priceModifier = priceModifier;
        }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getValue() { return value; }
        public void setValue(String value) { this.value = value; }
        public BigDecimal getPriceModifier() { return priceModifier; }
        public void setPriceModifier(BigDecimal priceModifier) { this.priceModifier = priceModifier; }
        public Boolean getIsDefault() { return isDefault; }
        public void setIsDefault(Boolean isDefault) { this.isDefault = isDefault; }
    }
}

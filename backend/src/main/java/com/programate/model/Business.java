package com.programate.model;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.List;

@Document(collection = "businesses")
public class Business extends BaseEntity {
    
    @Field("name")
    private String name;
    
    @Field("description")
    private String description;
    
    @Field("owner_id")
    private String ownerId;
    
    @Field("business_type")
    private String businessType; // verduleria, peluqueria, restaurante, etc.
    
    @Field("modules")
    private List<String> modules; // Lista de módulos habilitados
    
    @Field("address")
    private Address address;
    
    @Field("contact_info")
    private ContactInfo contactInfo;
    
    @Field("settings")
    private BusinessSettings settings;
    
    @Field("qr_code")
    private String qrCode;
    
    @Field("is_verified")
    private Boolean isVerified = false;

    // Constructors
    public Business() {}

    public Business(String name, String description, String ownerId, String businessType) {
        this.name = name;
        this.description = description;
        this.ownerId = ownerId;
        this.businessType = businessType;
    }

    // Getters and Setters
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

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
    }

    public String getBusinessType() {
        return businessType;
    }

    public void setBusinessType(String businessType) {
        this.businessType = businessType;
    }

    public List<String> getModules() {
        return modules;
    }

    public void setModules(List<String> modules) {
        this.modules = modules;
    }

    public Address getAddress() {
        return address;
    }

    public void setAddress(Address address) {
        this.address = address;
    }

    public ContactInfo getContactInfo() {
        return contactInfo;
    }

    public void setContactInfo(ContactInfo contactInfo) {
        this.contactInfo = contactInfo;
    }

    public BusinessSettings getSettings() {
        return settings;
    }

    public void setSettings(BusinessSettings settings) {
        this.settings = settings;
    }

    public String getQrCode() {
        return qrCode;
    }

    public void setQrCode(String qrCode) {
        this.qrCode = qrCode;
    }

    public Boolean getIsVerified() {
        return isVerified;
    }

    public void setIsVerified(Boolean isVerified) {
        this.isVerified = isVerified;
    }

    // Inner classes
    public static class Address {
        private String street;
        private String city;
        private String state;
        private String zipCode;
        private String country;
        private Double latitude;
        private Double longitude;

        // Constructors, getters and setters
        public Address() {}

        public String getStreet() { return street; }
        public void setStreet(String street) { this.street = street; }
        public String getCity() { return city; }
        public void setCity(String city) { this.city = city; }
        public String getState() { return state; }
        public void setState(String state) { this.state = state; }
        public String getZipCode() { return zipCode; }
        public void setZipCode(String zipCode) { this.zipCode = zipCode; }
        public String getCountry() { return country; }
        public void setCountry(String country) { this.country = country; }
        public Double getLatitude() { return latitude; }
        public void setLatitude(Double latitude) { this.latitude = latitude; }
        public Double getLongitude() { return longitude; }
        public void setLongitude(Double longitude) { this.longitude = longitude; }
    }

    public static class ContactInfo {
        private String phone;
        private String email;
        private String website;
        private String whatsapp;

        // Constructors, getters and setters
        public ContactInfo() {}

        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getWebsite() { return website; }
        public void setWebsite(String website) { this.website = website; }
        public String getWhatsapp() { return whatsapp; }
        public void setWhatsapp(String whatsapp) { this.whatsapp = whatsapp; }
    }

    public static class BusinessSettings {
        private String timezone;
        private String currency;
        private Boolean allowOnlineOrders;
        private Boolean allowReservations;
        private String workingHours;
        private String[] workingDays;

        // Constructors, getters and setters
        public BusinessSettings() {}

        public String getTimezone() { return timezone; }
        public void setTimezone(String timezone) { this.timezone = timezone; }
        public String getCurrency() { return currency; }
        public void setCurrency(String currency) { this.currency = currency; }
        public Boolean getAllowOnlineOrders() { return allowOnlineOrders; }
        public void setAllowOnlineOrders(Boolean allowOnlineOrders) { this.allowOnlineOrders = allowOnlineOrders; }
        public Boolean getAllowReservations() { return allowReservations; }
        public void setAllowReservations(Boolean allowReservations) { this.allowReservations = allowReservations; }
        public String getWorkingHours() { return workingHours; }
        public void setWorkingHours(String workingHours) { this.workingHours = workingHours; }
        public String[] getWorkingDays() { return workingDays; }
        public void setWorkingDays(String[] workingDays) { this.workingDays = workingDays; }
    }
}

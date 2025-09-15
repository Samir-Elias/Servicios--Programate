package com.programate.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class BusinessRegistrationRequest {
    
    @NotBlank
    private String name;
    
    @NotBlank
    private String description;
    
    @NotBlank
    private String businessType;
    
    @NotNull
    private List<String> modules;
    
    private AddressDto address;
    private ContactInfoDto contactInfo;
    private BusinessSettingsDto settings;

    // Constructors
    public BusinessRegistrationRequest() {}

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

    public AddressDto getAddress() {
        return address;
    }

    public void setAddress(AddressDto address) {
        this.address = address;
    }

    public ContactInfoDto getContactInfo() {
        return contactInfo;
    }

    public void setContactInfo(ContactInfoDto contactInfo) {
        this.contactInfo = contactInfo;
    }

    public BusinessSettingsDto getSettings() {
        return settings;
    }

    public void setSettings(BusinessSettingsDto settings) {
        this.settings = settings;
    }

    // Inner DTOs
    public static class AddressDto {
        private String street;
        private String city;
        private String state;
        private String zipCode;
        private String country;
        private Double latitude;
        private Double longitude;

        // Getters and Setters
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

    public static class ContactInfoDto {
        private String phone;
        private String email;
        private String website;
        private String whatsapp;

        // Getters and Setters
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getWebsite() { return website; }
        public void setWebsite(String website) { this.website = website; }
        public String getWhatsapp() { return whatsapp; }
        public void setWhatsapp(String whatsapp) { this.whatsapp = whatsapp; }
    }

    public static class BusinessSettingsDto {
        private String timezone;
        private String currency;
        private Boolean allowOnlineOrders;
        private Boolean allowReservations;
        private String workingHours;
        private String[] workingDays;

        // Getters and Setters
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

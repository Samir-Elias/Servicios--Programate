package com.programate.service;

import com.programate.dto.BusinessRegistrationRequest;
import com.programate.model.Business;
import com.programate.repository.BusinessRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BusinessService {

    @Autowired
    private BusinessRepository businessRepository;

    @Autowired
    private QrCodeService qrCodeService;

    public Business createBusiness(String ownerId, BusinessRegistrationRequest request) {
        Business business = new Business();
        business.setName(request.getName());
        business.setDescription(request.getDescription());
        business.setOwnerId(ownerId);
        business.setBusinessType(request.getBusinessType());
        business.setModules(request.getModules());

        // Set address
        if (request.getAddress() != null) {
            Business.Address address = new Business.Address();
            address.setStreet(request.getAddress().getStreet());
            address.setCity(request.getAddress().getCity());
            address.setState(request.getAddress().getState());
            address.setZipCode(request.getAddress().getZipCode());
            address.setCountry(request.getAddress().getCountry());
            address.setLatitude(request.getAddress().getLatitude());
            address.setLongitude(request.getAddress().getLongitude());
            business.setAddress(address);
        }

        // Set contact info
        if (request.getContactInfo() != null) {
            Business.ContactInfo contactInfo = new Business.ContactInfo();
            contactInfo.setPhone(request.getContactInfo().getPhone());
            contactInfo.setEmail(request.getContactInfo().getEmail());
            contactInfo.setWebsite(request.getContactInfo().getWebsite());
            contactInfo.setWhatsapp(request.getContactInfo().getWhatsapp());
            business.setContactInfo(contactInfo);
        }

        // Set settings
        if (request.getSettings() != null) {
            Business.BusinessSettings settings = new Business.BusinessSettings();
            settings.setTimezone(request.getSettings().getTimezone());
            settings.setCurrency(request.getSettings().getCurrency());
            settings.setAllowOnlineOrders(request.getSettings().getAllowOnlineOrders());
            settings.setAllowReservations(request.getSettings().getAllowReservations());
            settings.setWorkingHours(request.getSettings().getWorkingHours());
            settings.setWorkingDays(request.getSettings().getWorkingDays());
            business.setSettings(settings);
        }

        // Generate QR code
        String qrCode = qrCodeService.generateQrCode(business.getId());
        business.setQrCode(qrCode);

        return businessRepository.save(business);
    }

    public List<Business> getBusinessesByOwner(String ownerId) {
        return businessRepository.findByOwnerIdAndIsActiveTrue(ownerId);
    }

    public Optional<Business> getBusinessById(String id) {
        return businessRepository.findById(id);
    }

    public Optional<Business> getBusinessByQrCode(String qrCode) {
        return businessRepository.findByQrCodeAndIsActiveTrue(qrCode);
    }

    public List<Business> getBusinessesByType(String businessType) {
        return businessRepository.findByBusinessTypeAndIsActiveTrue(businessType);
    }

    public List<Business> getBusinessesByModule(String module) {
        return businessRepository.findByModuleAndIsActiveTrue(module);
    }

    public List<Business> searchBusinesses(String name) {
        return businessRepository.findByNameContainingIgnoreCaseAndIsActiveTrue(name);
    }

    public Business updateBusiness(String id, BusinessRegistrationRequest request) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Business not found"));

        business.setName(request.getName());
        business.setDescription(request.getDescription());
        business.setBusinessType(request.getBusinessType());
        business.setModules(request.getModules());

        // Update other fields as needed
        return businessRepository.save(business);
    }

    public void deleteBusiness(String id) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Business not found"));
        
        business.setIsActive(false);
        businessRepository.save(business);
    }

    public List<Business> getVerifiedBusinesses() {
        return businessRepository.findByIsVerifiedTrueAndIsActiveTrue();
    }
}

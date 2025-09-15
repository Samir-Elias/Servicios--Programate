package com.programate.controller;

import com.programate.dto.BusinessRegistrationRequest;
import com.programate.model.Business;
import com.programate.service.AuthService;
import com.programate.service.BusinessService;
import com.programate.service.QrCodeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/businesses")
@CrossOrigin(origins = "*")
public class BusinessController {

    @Autowired
    private BusinessService businessService;

    @Autowired
    private AuthService authService;

    @Autowired
    private QrCodeService qrCodeService;

    @GetMapping("/my-businesses")
    public ResponseEntity<?> getMyBusinesses() {
        try {
            String ownerId = authService.getCurrentUser().getId();
            List<Business> businesses = businessService.getBusinessesByOwner(ownerId);
            return ResponseEntity.ok(businesses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBusinessById(@PathVariable String id) {
        try {
            Optional<Business> business = businessService.getBusinessById(id);
            if (business.isPresent()) {
                return ResponseEntity.ok(business.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/qr/{qrCode}")
    public ResponseEntity<?> getBusinessByQrCode(@PathVariable String qrCode) {
        try {
            Optional<Business> business = businessService.getBusinessByQrCode(qrCode);
            if (business.isPresent()) {
                return ResponseEntity.ok(business.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/type/{businessType}")
    public ResponseEntity<?> getBusinessesByType(@PathVariable String businessType) {
        try {
            List<Business> businesses = businessService.getBusinessesByType(businessType);
            return ResponseEntity.ok(businesses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/module/{module}")
    public ResponseEntity<?> getBusinessesByModule(@PathVariable String module) {
        try {
            List<Business> businesses = businessService.getBusinessesByModule(module);
            return ResponseEntity.ok(businesses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchBusinesses(@RequestParam String name) {
        try {
            List<Business> businesses = businessService.searchBusinesses(name);
            return ResponseEntity.ok(businesses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBusiness(@PathVariable String id, @Valid @RequestBody BusinessRegistrationRequest request) {
        try {
            Business business = businessService.updateBusiness(id, request);
            return ResponseEntity.ok(business);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBusiness(@PathVariable String id) {
        try {
            businessService.deleteBusiness(id);
            return ResponseEntity.ok(Map.of("message", "Business deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/verified")
    public ResponseEntity<?> getVerifiedBusinesses() {
        try {
            List<Business> businesses = businessService.getVerifiedBusinesses();
            return ResponseEntity.ok(businesses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}/qr")
    public ResponseEntity<?> generateQrCode(@PathVariable String id) {
        try {
            String qrCode = qrCodeService.generateQrCode(id);
            return ResponseEntity.ok(Map.of("qrCode", qrCode));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}/module/{moduleType}/qr")
    public ResponseEntity<?> generateModuleQrCode(@PathVariable String id, @PathVariable String moduleType) {
        try {
            String qrCode = qrCodeService.generateQrCodeForModule(id, moduleType);
            return ResponseEntity.ok(Map.of("qrCode", qrCode));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

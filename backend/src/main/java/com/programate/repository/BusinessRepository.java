package com.programate.repository;

import com.programate.model.Business;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusinessRepository extends MongoRepository<Business, String> {
    
    // Buscar negocios por propietario
    List<Business> findByOwnerIdAndIsActiveTrue(String ownerId);
    
    // Buscar negocios por tipo
    List<Business> findByBusinessTypeAndIsActiveTrue(String businessType);
    
    // Buscar negocios por módulo específico
    @Query("{ 'modules': { $in: [?0] }, 'isActive': true }")
    List<Business> findByModuleAndIsActiveTrue(String module);
    
    // Buscar negocio por QR code
    Optional<Business> findByQrCodeAndIsActiveTrue(String qrCode);
    
    // Buscar negocios verificados
    List<Business> findByIsVerifiedTrueAndIsActiveTrue();
    
    // Buscar por nombre (búsqueda parcial)
    @Query("{ 'name': { $regex: ?0, $options: 'i' }, 'isActive': true }")
    List<Business> findByNameContainingIgnoreCaseAndIsActiveTrue(String name);
    
    // Buscar por ubicación (usando coordenadas)
    @Query("{ 'address.latitude': { $gte: ?0, $lte: ?2 }, 'address.longitude': { $gte: ?1, $lte: ?3 }, 'isActive': true }")
    List<Business> findByLocationRange(Double minLat, Double minLng, Double maxLat, Double maxLng);
}

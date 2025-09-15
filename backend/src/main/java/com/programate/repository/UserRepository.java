package com.programate.repository;

import com.programate.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    
    // Buscar por email
    Optional<User> findByEmailAndIsActiveTrue(String email);
    
    // Buscar por Google ID
    Optional<User> findByGoogleIdAndIsActiveTrue(String googleId);
    
    // Buscar por teléfono
    Optional<User> findByPhoneAndIsActiveTrue(String phone);
    
    // Buscar usuarios por rol
    @Query("{ 'roles': { $in: [?0] }, 'isActive': true }")
    List<User> findByRoleAndIsActiveTrue(String role);
    
    // Buscar usuarios con FCM token (para notificaciones)
    @Query("{ 'fcmToken': { $exists: true, $ne: null }, 'isActive': true }")
    List<User> findUsersWithFcmToken();
    
    // Verificar si existe email
    boolean existsByEmailAndIsActiveTrue(String email);
    
    // Buscar por nombre (búsqueda parcial)
    @Query("{ $or: [ { 'firstName': { $regex: ?0, $options: 'i' } }, { 'lastName': { $regex: ?0, $options: 'i' } } ], 'isActive': true }")
    List<User> findByNameContainingIgnoreCaseAndIsActiveTrue(String name);
}

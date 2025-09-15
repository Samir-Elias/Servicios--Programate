package com.programate.repository;

import com.programate.model.Order;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends MongoRepository<Order, String> {
    
    // Buscar pedidos por negocio
    List<Order> findByBusinessIdAndIsActiveTrueOrderByCreatedAtDesc(String businessId);
    
    // Buscar pedidos por cliente
    List<Order> findByCustomerIdAndIsActiveTrueOrderByCreatedAtDesc(String customerId);
    
    // Buscar pedidos por estado
    List<Order> findByBusinessIdAndStatusAndIsActiveTrueOrderByCreatedAtDesc(String businessId, Order.OrderStatus status);
    
    // Buscar pedidos por número
    Optional<Order> findByOrderNumberAndIsActiveTrue(String orderNumber);
    
    // Buscar pedidos por rango de fechas
    @Query("{ 'businessId': ?0, 'createdAt': { $gte: ?1, $lte: ?2 }, 'isActive': true }")
    List<Order> findByBusinessIdAndDateRange(String businessId, LocalDateTime startDate, LocalDateTime endDate);
    
    // Buscar pedidos pendientes
    @Query("{ 'businessId': ?0, 'status': { $in: ['PENDING', 'CONFIRMED', 'PREPARING'] }, 'isActive': true }")
    List<Order> findPendingOrdersByBusinessId(String businessId);
    
    // Buscar pedidos por módulo
    List<Order> findByBusinessIdAndModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String businessId, String moduleType);
    
    // Contar pedidos por estado
    long countByBusinessIdAndStatusAndIsActiveTrue(String businessId, Order.OrderStatus status);
    
    // Buscar pedidos programados
    @Query("{ 'businessId': ?0, 'scheduledTime': { $gte: ?1, $lte: ?2 }, 'isActive': true }")
    List<Order> findScheduledOrdersByBusinessId(String businessId, LocalDateTime startTime, LocalDateTime endTime);
    
    // Buscar pedidos por cliente y negocio
    List<Order> findByCustomerIdAndBusinessIdAndIsActiveTrueOrderByCreatedAtDesc(String customerId, String businessId);
    
    // Buscar pedidos recientes (últimas 24 horas)
    @Query("{ 'businessId': ?0, 'createdAt': { $gte: ?1 }, 'isActive': true }")
    List<Order> findRecentOrdersByBusinessId(String businessId, LocalDateTime since);
}

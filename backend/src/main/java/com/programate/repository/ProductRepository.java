package com.programate.repository;

import com.programate.model.Product;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductRepository extends MongoRepository<Product, String> {
    
    // Buscar productos por negocio
    List<Product> findByBusinessIdAndIsActiveTrue(String businessId);
    
    // Buscar productos por negocio y módulo
    List<Product> findByBusinessIdAndModuleTypeAndIsActiveTrue(String businessId, String moduleType);
    
    // Buscar productos por categoría
    List<Product> findByBusinessIdAndCategoryAndIsActiveTrue(String businessId, String category);
    
    // Buscar productos disponibles
    List<Product> findByBusinessIdAndIsAvailableTrueAndIsActiveTrue(String businessId);
    
    // Buscar por rango de precios
    @Query("{ 'businessId': ?0, 'price': { $gte: ?1, $lte: ?2 }, 'isActive': true }")
    List<Product> findByBusinessIdAndPriceRange(String businessId, BigDecimal minPrice, BigDecimal maxPrice);
    
    // Buscar por tags
    @Query("{ 'businessId': ?0, 'tags': { $in: ?1 }, 'isActive': true }")
    List<Product> findByBusinessIdAndTagsIn(String businessId, List<String> tags);
    
    // Búsqueda de texto completo
    @Query("{ 'businessId': ?0, $or: [ { 'name': { $regex: ?1, $options: 'i' } }, { 'description': { $regex: ?1, $options: 'i' } } ], 'isActive': true }")
    List<Product> findByBusinessIdAndTextSearch(String businessId, String searchText);
    
    // Buscar productos con stock bajo
    @Query("{ 'businessId': ?0, 'stockQuantity': { $lte: ?1 }, 'isActive': true }")
    List<Product> findByBusinessIdAndLowStock(String businessId, Integer threshold);
    
    // Contar productos por negocio
    long countByBusinessIdAndIsActiveTrue(String businessId);
    
    // Buscar productos por atributos específicos (flexible para NoSQL)
    @Query("{ 'businessId': ?0, 'attributes.?1': ?2, 'isActive': true }")
    List<Product> findByBusinessIdAndAttribute(String businessId, String attributeKey, Object attributeValue);
}

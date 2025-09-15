package com.programate.service;

import com.programate.model.Product;
import com.programate.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> getProductsByBusiness(String businessId) {
        return productRepository.findByBusinessIdAndIsActiveTrue(businessId);
    }

    public List<Product> getProductsByBusinessAndModule(String businessId, String moduleType) {
        return productRepository.findByBusinessIdAndModuleTypeAndIsActiveTrue(businessId, moduleType);
    }

    public List<Product> getProductsByCategory(String businessId, String category) {
        return productRepository.findByBusinessIdAndCategoryAndIsActiveTrue(businessId, category);
    }

    public List<Product> getAvailableProducts(String businessId) {
        return productRepository.findByBusinessIdAndIsAvailableTrueAndIsActiveTrue(businessId);
    }

    public List<Product> searchProducts(String businessId, String searchText) {
        return productRepository.findByBusinessIdAndTextSearch(businessId, searchText);
    }

    public List<Product> getProductsByPriceRange(String businessId, BigDecimal minPrice, BigDecimal maxPrice) {
        return productRepository.findByBusinessIdAndPriceRange(businessId, minPrice, maxPrice);
    }

    public List<Product> getProductsByTags(String businessId, List<String> tags) {
        return productRepository.findByBusinessIdAndTagsIn(businessId, tags);
    }

    public Optional<Product> getProductById(String id) {
        return productRepository.findById(id);
    }

    public Product updateProduct(String id, Product product) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        existingProduct.setName(product.getName());
        existingProduct.setDescription(product.getDescription());
        existingProduct.setPrice(product.getPrice());
        existingProduct.setCategory(product.getCategory());
        existingProduct.setImages(product.getImages());
        existingProduct.setVariants(product.getVariants());
        existingProduct.setAttributes(product.getAttributes());
        existingProduct.setIsAvailable(product.getIsAvailable());
        existingProduct.setStockQuantity(product.getStockQuantity());
        existingProduct.setMinOrderQuantity(product.getMinOrderQuantity());
        existingProduct.setMaxOrderQuantity(product.getMaxOrderQuantity());
        existingProduct.setTags(product.getTags());
        
        return productRepository.save(existingProduct);
    }

    public void deleteProduct(String id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        product.setIsActive(false);
        productRepository.save(product);
    }

    public List<Product> getLowStockProducts(String businessId, Integer threshold) {
        return productRepository.findByBusinessIdAndLowStock(businessId, threshold);
    }

    public long getProductCount(String businessId) {
        return productRepository.countByBusinessIdAndIsActiveTrue(businessId);
    }
}

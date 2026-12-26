package com.example.demo.Controller;

import com.example.demo.Entity.CakeOrder;
import com.example.demo.Repo.CakeOrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private CakeOrderRepository orderRepository;

    // Create a new order
    @PostMapping
    public CakeOrder createOrder(@RequestBody CakeOrder order) {
        return orderRepository.save(order);
    }

    // Get all orders
    @GetMapping
    public List<CakeOrder> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get order by ID
    @GetMapping("/{orderId}")
    public ResponseEntity<CakeOrder> getOrderById(@PathVariable Long orderId) {
        Optional<CakeOrder> order = orderRepository.findById(orderId);
        return order.map(ResponseEntity::ok)
                   .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Get orders by customer email
    @GetMapping("/customer/{email}")
    public List<CakeOrder> getOrdersByCustomerEmail(@PathVariable String email) {
        return orderRepository.findByCustomerEmail(email);
    }

    // Get orders by cake name (search)
    @GetMapping("/search")
    public List<CakeOrder> searchOrdersByCakeName(@RequestParam String name) {
        return orderRepository.findByCakeNameContainingIgnoreCase(name);
    }

    // Update an order
    @PutMapping("/{orderId}")
    public ResponseEntity<CakeOrder> updateOrder(
            @PathVariable Long orderId, 
            @RequestBody CakeOrder orderDetails) {
        
        Optional<CakeOrder> optionalOrder = orderRepository.findById(orderId);
        if (optionalOrder.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        CakeOrder order = optionalOrder.get();
        order.setCakeName(orderDetails.getCakeName());
        order.setPrice(orderDetails.getPrice());
        order.setQuantity(orderDetails.getQuantity());
        order.setImageUrl(orderDetails.getImageUrl());
        order.setCustomerEmail(orderDetails.getCustomerEmail());
        
        CakeOrder updatedOrder = orderRepository.save(order);
        return ResponseEntity.ok(updatedOrder);
    }

    @DeleteMapping("/{orderId}")
    public ResponseEntity<?> deleteOrder(@PathVariable(required = true) String orderId) {
        try {
            // Validate orderId is not "undefined" or empty
            if (orderId == null || orderId.equalsIgnoreCase("undefined") || orderId.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body("Order ID cannot be empty or undefined");
            }

            // Convert to Long safely
            Long id;
            try {
                id = Long.parseLong(orderId);
            } catch (NumberFormatException e) {
                return ResponseEntity.badRequest()
                        .body("Invalid Order ID format. Must be a number");
            }

            // Check existence and delete
            if (!orderRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }

            orderRepository.deleteById(id);
            return ResponseEntity.noContent().build();

        } catch (EmptyResultDataAccessException e) {
            // Handle case where item was already deleted
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Failed to delete order: " + e.getMessage());
        }
    }

    
}
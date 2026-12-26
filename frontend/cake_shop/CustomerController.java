package com.example.demo.Controller;

import com.example.demo.Entity.*;
import com.example.demo.Repo.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/customers")
public class CustomerController {

    private static final Logger logger = LoggerFactory.getLogger(CustomerController.class);

    @Autowired
    private CustomerRepository customerRepository;

    // Register a new customer
    @PostMapping("/register")
    public ResponseEntity<?> registerCustomer(@RequestBody Customer customer) {
        try {
            logger.info("Received registration request for email: {}", customer.getEmail());
            
            // Check if email already exists
            if (customerRepository.existsByEmail(customer.getEmail())) {
                logger.warn("Registration failed: Email {} already exists", customer.getEmail());
                return ResponseEntity
                        .badRequest()
                        .body("Error: Email is already in use!");
            }

            Customer savedCustomer = customerRepository.save(customer);
            logger.info("Customer registered successfully with ID: {}", savedCustomer.getId());
            return ResponseEntity.ok(savedCustomer);
        } catch (Exception e) {
            logger.error("Error registering customer: {}", e.getMessage(), e);
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error registering customer: " + e.getMessage());
        }
    }
} 
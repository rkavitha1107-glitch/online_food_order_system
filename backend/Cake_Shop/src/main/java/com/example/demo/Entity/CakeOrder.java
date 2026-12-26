package com.example.demo.Entity;

import jakarta.persistence.*;

@Entity
@Table(name = "cake_orders")
public class CakeOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderId;

    @Column(nullable = false)
    private String cakeName;

    @Column(nullable = false)
    private double price;

    private int quantity;
    
    @Column(name = "image_url")
    private String imageUrl;
    
    @Column(name = "customer_email", nullable = false)
    private String customerEmail;

    // Constructors
    public CakeOrder() {
    }

    public CakeOrder(String cakeName, double price, int quantity, String imageUrl, String customerEmail) {
        this.cakeName = cakeName;
        this.price = price;
        this.quantity = quantity;
        this.imageUrl = imageUrl;
        this.customerEmail = customerEmail;
    }

    // Getters and Setters
    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public String getCakeName() {
        return cakeName;
    }

    public void setCakeName(String cakeName) {
        this.cakeName = cakeName;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
    }
}
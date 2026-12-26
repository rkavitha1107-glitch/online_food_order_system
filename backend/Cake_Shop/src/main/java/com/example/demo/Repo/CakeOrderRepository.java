package com.example.demo.Repo;

import com.example.demo.Entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CakeOrderRepository extends JpaRepository<CakeOrder, Long> {
    List<CakeOrder> findByCustomerEmail(String customerEmail);
    List<CakeOrder> findByCakeNameContainingIgnoreCase(String cakeName);
}
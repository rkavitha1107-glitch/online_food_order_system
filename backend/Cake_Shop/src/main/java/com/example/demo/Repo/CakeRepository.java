package com.example.demo.Repo;

import com.example.demo.Entity.Cake;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CakeRepository extends JpaRepository<Cake, Long> {
    List<Cake> findByCategory(String category);
    List<Cake> findByNameContainingIgnoreCase(String name);
}
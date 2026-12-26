package com.example.demo.Controller;

import com.example.demo.Entity.Cake;
import com.example.demo.Repo.CakeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/cakes")
public class CakeController {

    @Autowired
    private CakeRepository cakeRepository;

    // Get all cakes
    @GetMapping
    public ResponseEntity<List<Cake>> getAllCakes() {
        List<Cake> cakes = cakeRepository.findAll();
        return ResponseEntity.ok(cakes);
    }

    // Get cake by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getCakeById(@PathVariable Long id) {
        Optional<Cake> cake = cakeRepository.findById(id);
        return cake.map(ResponseEntity::ok)
                  .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Add a new cake
    @PostMapping
    public ResponseEntity<Cake> addCake(@RequestBody Cake cake) {
        Cake savedCake = cakeRepository.save(cake);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedCake);
    }

    // Update a cake
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCake(@PathVariable Long id, @RequestBody Cake cakeDetails) {
        return cakeRepository.findById(id)
            .map(existingCake -> {
                existingCake.setName(cakeDetails.getName());
                existingCake.setDescription(cakeDetails.getDescription());
                existingCake.setPrice(cakeDetails.getPrice());
                existingCake.setCategory(cakeDetails.getCategory());
                existingCake.setStockQuantity(cakeDetails.getStockQuantity());
                existingCake.setImageUrl(cakeDetails.getImageUrl());
                Cake updatedCake = cakeRepository.save(existingCake);
                return ResponseEntity.ok(updatedCake);
            })
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Delete a cake
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCake(@PathVariable Long id) {
        if (cakeRepository.existsById(id)) {
            cakeRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Get cakes by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Cake>> getCakesByCategory(@PathVariable String category) {
        List<Cake> cakes = cakeRepository.findByCategory(category);
        return ResponseEntity.ok(cakes);
    }

    // Search cakes by name
    @GetMapping("/search")
    public ResponseEntity<List<Cake>> searchCakesByName(@RequestParam String name) {
        List<Cake> cakes = cakeRepository.findByNameContainingIgnoreCase(name);
        return ResponseEntity.ok(cakes);
    }
}
package com.backend.toyshop.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.toyshop.entity.Toy;
import com.backend.toyshop.repository.ToyRepository;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import jakarta.transaction.Transactional;


@RestController
@RequestMapping("/api/toys")
@CrossOrigin(origins = "http://localhost:5173")
public class ToyController {
    @Autowired
    private ToyRepository repo;

    @GetMapping
    public List<Toy> getAllToys(){
        return repo.findAll();
    }
     @GetMapping("/{id}")
    public Toy getToys(@PathVariable Long id){
        return repo.findById(id).orElse(null);
    }


    @PutMapping("/{id}")
public Toy updateToy(@PathVariable Long id, @RequestBody Toy updatedToy) {
    Toy toy = repo.findById(id).orElse(null);

    if(toy!=null){

        toy.setName(updatedToy.getName());
        toy.setCategory(updatedToy.getCategory());
         toy.setPrice(updatedToy.getPrice());
        toy.setImageUrl(updatedToy.getImageUrl());

        return repo.save(toy);

    }

    return null;
}

    @PostMapping
@Transactional
public Toy addToy(@RequestBody Toy toy) {
    System.out.println("Received: " + toy.getName());
    Toy saved = repo.save(toy);
    System.out.println("Saved ID: " + saved.getId());
    return saved;
}

    @DeleteMapping("/{id}")
    public void deleteToy(@PathVariable Long id){
        repo.deleteById(id);
    }
    

}

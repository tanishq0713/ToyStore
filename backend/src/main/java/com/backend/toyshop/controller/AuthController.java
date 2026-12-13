package com.backend.toyshop.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.toyshop.repository.UserRepository;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.toyshop.Auth.JwtUtil;
import com.backend.toyshop.entity.User;



@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins="*")
public class AuthController {

    @Autowired
    private UserRepository repo;
    @GetMapping("/all")
public Object getAllUsers() {
    return repo.findAll();
}

 @PostMapping("/login")
public String login(@RequestBody User user) {

    User existing = repo.findByEmail(user.getEmail()).orElse(null);

    System.out.println("INPUT EMAIL: " + user.getEmail());
    System.out.println("DB EMAIL: " + (existing != null ? existing.getEmail() : "NULL"));
    System.out.println("INPUT PASSWORD: " + user.getPassword());
    System.out.println("DB PASSWORD: " + (existing != null ? existing.getPassword() : "NULL"));

    if (existing != null && existing.getPassword().equals(user.getPassword())) {
        return JwtUtil.generateToken(existing.getEmail(), existing.getRole());
    }

    throw new RuntimeException("Invalid credentials");
}



@PostMapping("/register")
public String RegisterUser(@RequestBody User user) {
    if(repo.findByEmail(user.getEmail()).isPresent()){
        throw new RuntimeException("User already exists");
    }
    else{
        user.setRole("USER");

        repo.save(user);
    }

    return "User registered successfully";
}

}

package com.backend.toyshop.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.backend.toyshop.Auth.JwtUtil;
import com.backend.toyshop.entity.cart;
import com.backend.toyshop.entity.User;
import com.backend.toyshop.repository.CartRepository;
import com.backend.toyshop.repository.UserRepository;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173")
public class cartController {

    @Autowired
    private UserRepository urepo;

    @Autowired
    private CartRepository crepo;

    
    @PostMapping
    public cart addtoCart(
            @RequestHeader("Authorization") String token,
            @RequestBody cart cartitem
    ) {
        String jwt = token.substring(7);
        String email = JwtUtil.validateToken(jwt).getSubject();

        User user = urepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

       
        List<cart> existing = crepo.findByUserIdAndToyId(user.getId(), cartitem.getToyId());

        if (!existing.isEmpty()) {
            cart existingItem = existing.get(0);
            existingItem.setQuantity(existingItem.getQuantity() + 1);
            return crepo.save(existingItem);
        }

        cartitem.setUserId(user.getId());
        return crepo.save(cartitem);
    }


    @PutMapping("/{id}")
    public cart updateQuantity(
        @RequestHeader("Authorization") String token,
        @PathVariable Long id,
        @RequestBody cart updated
) {
    String jwt = token.substring(7);
    String email = JwtUtil.validateToken(jwt).getSubject();

    User user = urepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    cart item = crepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Item not found"));

    
    if (!item.getUserId().equals(user.getId())) {
        throw new RuntimeException("Unauthorized");
    }

    if (updated.getQuantity() <= 0) {
        crepo.delete(item);
        return null;
    }

    item.setQuantity(updated.getQuantity());
    return crepo.save(item);
    }

 
    @GetMapping
    public List<cart> getCart(@RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        String email = JwtUtil.validateToken(jwt).getSubject();

        User user = urepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return crepo.findByUserId(user.getId());
    }


    @DeleteMapping("/{id}")
    public String deleteItem(@PathVariable Long id) {
        crepo.deleteById(id);
        return "Item removed";
    }
}
package com.backend.toyshop.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.toyshop.entity.cart;

public interface CartRepository extends JpaRepository<cart, Long>{
    List<cart> findByUserIdAndToyId(Long userId,Long toyId);
    List<cart> findByUserId(Long userId);

}

package com.backend.toyshop.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.toyshop.entity.Toy;

public interface ToyRepository extends JpaRepository<Toy, Long>{

}

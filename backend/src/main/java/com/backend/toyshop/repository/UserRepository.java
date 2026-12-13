package com.backend.toyshop.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.toyshop.entity.User;
    
import java.util.Optional;




public interface UserRepository extends JpaRepository<User, Long>{

    Optional<User> findByEmail(String email);

}


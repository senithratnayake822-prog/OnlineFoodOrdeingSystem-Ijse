package com.Crave.Bite.onlineFoodOrdering.dao;

import com.Crave.Bite.onlineFoodOrdering.entities.CartEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartDao extends JpaRepository<CartEntity, Long> {

    Optional<CartEntity> findByUserId(Long userId);
}
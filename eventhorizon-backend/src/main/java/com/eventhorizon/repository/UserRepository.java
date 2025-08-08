package com.eventhorizon.repository;

import com.eventhorizon.model.User;

import java.util.*;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository // ← Tells Spring: "This handles database operations"
// user repo is accessed by auth service to access methods, defined here, below
// 2 are useDefined functions
// But @repo has many builtIn functions
/*
 * userRepository.save(user); // ← Spring provides
 * userRepository.findById(1L); // ← Spring provides
 * userRepository.findAll(); // ← Spring provides
 * userRepository.deleteById(1L); // ← Spring provides
 * userRepository.count();  // ← Spring provides
 */
public interface UserRepository extends JpaRepository<User, Long> {

    // Opotional is Safe way to handle "not found" - No null pointer exceptions
    @Query(value = "SELECT * FROM users WHERE email = :email", nativeQuery = true)
    Optional<User> findByEmailNative(@Param("email") String email);

    @Query(value = "SELECT COUNT(*) FROM users WHERE email = :email", nativeQuery = true)
    int countByEmailNative(@Param("email") String email);

    // Native query to register (insert) a user
    @Query(value = "INSERT INTO users (email, password, name, created_at) VALUES (:email, :password, :name, CURRENT_TIMESTAMP)", nativeQuery = true)
    void registerUserNative(@Param("email") String email, @Param("password") String password, @Param("name") String name);
}
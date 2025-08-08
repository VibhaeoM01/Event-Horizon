
package com.eventhorizon.service;

import com.eventhorizon.model.User;
import com.eventhorizon.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    public Map<String, Object> registerUser(String name, String email, String password) {
        System.out.println("[DEBUG] Register attempt: name=" + name + ", email=" + email + ", password=" + password);
        if (userRepository.existsByEmailNative(email)) {
            System.out.println("[DEBUG] Registration failed: Email already exists: " + email);
            throw new RuntimeException("Email already exists");
        }
        User newUser = new User(email, passwordEncoder.encode(password), name);
        userRepository.save(newUser);
        System.out.println("[DEBUG] Registration successful for email: " + email);
        String token = jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(newUser.getEmail(), newUser.getPassword(), new java.util.ArrayList<>()));
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        // Only return safe user info
        Map<String, Object> safeUser = new HashMap<>();
        safeUser.put("id", newUser.getId());
        safeUser.put("email", newUser.getEmail());
        safeUser.put("name", newUser.getName());
        response.put("user", safeUser);
        return response;
    }

    public Map<String, Object> authenticateUser(String email, String password) {
        System.out.println("[DEBUG] Login attempt: email=" + email + ", password=" + password);
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, password)
            );
            User user = userRepository.findByEmailNative(email).orElseThrow(() -> new RuntimeException("User Not Found"));
            System.out.println("[DEBUG] Login successful for email: " + email);
            String token = jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPassword(), new java.util.ArrayList<>()));
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            // Only return safe user info
            Map<String, Object> safeUser = new HashMap<>();
            safeUser.put("id", user.getId());
            safeUser.put("email", user.getEmail());
            safeUser.put("name", user.getName());
            response.put("user", safeUser);
            return response;
        } catch (AuthenticationException e) {
            System.out.println("[DEBUG] Login failed for email: " + email + ". Reason: " + e.getMessage());
            throw new RuntimeException("Invalid credentials");
        }
    }
}
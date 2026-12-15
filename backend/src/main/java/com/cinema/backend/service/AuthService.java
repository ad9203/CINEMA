
package com.cinema.backend.service;

import java.util.Map;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.cinema.backend.dto.AuthResponse;
import com.cinema.backend.dto.LoginRequest;
import com.cinema.backend.dto.RegisterRequest;
import com.cinema.backend.dto.UserResponse;
import com.cinema.backend.repository.UserRepository;
import com.cinema.backend.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
        	throw new ResponseStatusException(
        		    HttpStatus.CONFLICT,
        		    "Email already registered"
        		);
        }

        String hashedPassword =
                passwordEncoder.encode(request.getPassword());

        Long userId = userRepository.save(
            request.getFullName().trim(),
            email,
            hashedPassword
        );

        String token = jwtService.generateToken(userId, email);

        return new AuthResponse(
            token,
            userId,
            request.getFullName().trim(),
            email
        );
    }

    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (!userRepository.existsByEmail(email)) {
        	throw new ResponseStatusException(
        		    HttpStatus.UNAUTHORIZED,
        		    "Invalid email or password"
        		);
        }

        Map<String, Object> user =
                userRepository.findByEmail(email);

        String storedPassword =
                (String) user.get("password_hash");

        if (!passwordEncoder.matches(
                request.getPassword(), storedPassword)) {

        	throw new ResponseStatusException(
        		    HttpStatus.UNAUTHORIZED,
        		    "Invalid email or password"
        		);
        }
 
        Long userId = ((Number) user.get("id")).longValue();

        String fullName = (String) user.get("full_name");

        String token = jwtService.generateToken(userId, email);

        return new AuthResponse(
            token,
            userId,
            fullName,
            email
        );
    }
    
    public UserResponse getCurrentUser(Long userId) {

        Map<String, Object> user = userRepository.findById(userId);

        return new UserResponse(
            ((Number) user.get("id")).longValue(),
            (String) user.get("full_name"),
            (String) user.get("email")
        );
    }
}

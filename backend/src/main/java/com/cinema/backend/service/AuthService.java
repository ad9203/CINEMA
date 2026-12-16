
package com.cinema.backend.service;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.cinema.backend.dto.AuthResponse;
import com.cinema.backend.dto.LoginRequest;
import com.cinema.backend.dto.RegisterRequest;
import com.cinema.backend.dto.RegistrationResponse;
import com.cinema.backend.dto.UserResponse;
import com.cinema.backend.repository.UserRepository;
import com.cinema.backend.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final EmailVerificationService emailVerificationService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            EmailVerificationService emailVerificationService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.emailVerificationService = emailVerificationService;
    }

    public RegistrationResponse register(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        String fullName = request.getFullName().trim();

        String hashedPassword =
                passwordEncoder.encode(request.getPassword());

        Long userId = userRepository.save(
                fullName,
                email,
                hashedPassword
        );

        // Send verification email instead of generating a JWT
        emailVerificationService.sendVerificationEmail(
                userId,
                fullName,
                email
        );

        return new RegistrationResponse(
                "Registration successful. Please verify your email.",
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

        // Check email verification after validating the password
        boolean emailVerified =
                Boolean.TRUE.equals(user.get("email_verified"));

        if (!emailVerified) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Please verify your email before logging in"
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

        Map<String, Object> user =
                userRepository.findById(userId);

        return new UserResponse(
                ((Number) user.get("id")).longValue(),
                (String) user.get("full_name"),
                (String) user.get("email")
        );
    }
}

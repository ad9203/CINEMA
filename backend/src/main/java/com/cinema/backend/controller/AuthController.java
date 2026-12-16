
package com.cinema.backend.controller;

import java.util.Map;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestParam;
import com.cinema.backend.service.EmailVerificationService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.ResponseStatus;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;

import com.cinema.backend.dto.AuthResponse;
import com.cinema.backend.dto.LoginRequest;
import com.cinema.backend.dto.RegisterRequest;
import com.cinema.backend.dto.RegistrationResponse;
import com.cinema.backend.dto.UserResponse;
import com.cinema.backend.security.UserPrincipal;
import com.cinema.backend.service.AuthService;
import jakarta.validation.Valid;
import com.cinema.backend.dto.ForgotPasswordRequest;
import com.cinema.backend.dto.ResetPasswordRequest;
import com.cinema.backend.service.PasswordResetService;

@RestController
@RequestMapping("/api/auth")
@Validated
public class AuthController {

    private final AuthService authService;
    private final EmailVerificationService emailVerificationService;
    private final PasswordResetService passwordResetService;
    public AuthController(
            AuthService authService,
            EmailVerificationService emailVerificationService,
            PasswordResetService passwordResetService) {

        this.authService = authService;
        this.emailVerificationService = emailVerificationService;
        this.passwordResetService = passwordResetService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public RegistrationResponse register(
            @Valid @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(
            @Valid @RequestBody LoginRequest request) {

        return authService.login(request);
    }
    
    @PostMapping("/resend-verification")
    public ResponseEntity<Map<String, String>> resendVerification(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");

        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Email is required.")
            );
        }

        emailVerificationService.resendVerificationEmail(email.trim());

        return ResponseEntity.ok(
            Map.of(
                "message",
                "If your account exists and is not verified, a verification email has been sent."
            )
        );
    }
    
    @GetMapping("/me")
    public UserResponse getCurrentUser(
            @AuthenticationPrincipal UserPrincipal principal) {

        return authService.getCurrentUser(principal.userId());
    }
    
    @GetMapping("/verify-email")
    public Map<String, String> verifyEmail(
            @RequestParam String token) {

        emailVerificationService.verifyEmail(token);

        return Map.of(
            "message",
            "Email verified successfully. You can now log in."
        );
    }
    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request) {

        passwordResetService.sendPasswordResetEmail(request.getEmail());

        return ResponseEntity.ok(
            Map.of(
                "message",
                "If an account exists with this email, a password reset link has been sent."
            )
        );
    }
    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        passwordResetService.resetPassword(
            request.getToken(),
            request.getNewPassword()
        );

        return ResponseEntity.ok(
            Map.of("message", "Password reset successfully. Please log in.")
        );
    }
}

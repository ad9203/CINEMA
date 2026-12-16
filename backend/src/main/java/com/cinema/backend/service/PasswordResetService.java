
package com.cinema.backend.service;

import java.security.MessageDigest;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cinema.backend.repository.PasswordResetRepository;
import com.cinema.backend.repository.UserRepository;

@Service
public class PasswordResetService {

    private final PasswordResetRepository tokenRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;
    @Value("${app.frontend.url}")
    private String frontendUrl;

    private final SecureRandom secureRandom = new SecureRandom();

    public PasswordResetService(
            PasswordResetRepository tokenRepository,
            UserRepository userRepository,
            EmailService emailService,
            PasswordEncoder passwordEncoder) {

        this.tokenRepository = tokenRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
    }

    public void sendPasswordResetEmail(String email) {

        if (!userRepository.existsByEmail(email)) {
            return;
        }

        Map<String, Object> user = userRepository.findByEmail(email);

        Long userId = ((Number) user.get("id")).longValue();
        String fullName = (String) user.get("full_name");

        tokenRepository.invalidatePendingTokens(userId);

        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);

        String rawToken = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        String tokenHash = hashToken(rawToken);

        Instant expiresAt = Instant.now().plus(15, ChronoUnit.MINUTES);

        tokenRepository.saveToken(userId, tokenHash, expiresAt);

        String resetLink =
        	    frontendUrl + "/reset-password?token=" + rawToken;

        String subject = "Reset your CINEMA password";

        String body = """
                Hello %s,

                We received a request to reset your CINEMA password.

                Click the link below to create a new password:

                %s

                This link expires in 15 minutes.

                If you did not request a password reset, please ignore this email.

                Regards,
                CINEMA Team
                """.formatted(fullName, resetLink);

        emailService.sendEmail(email, subject, body);
    }

    @Transactional
    public void resetPassword(String rawToken, String newPassword) {

        String tokenHash = hashToken(rawToken);

        Map<String, Object> token;

        try {
            token = tokenRepository.findValidToken(tokenHash);
        } catch (EmptyResultDataAccessException ex) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid or expired password reset link");
        }

        Long tokenId = ((Number) token.get("id")).longValue();
        Long userId = ((Number) token.get("user_id")).longValue();

        int updatedRows = tokenRepository.markTokenAsUsed(tokenId);

        if (updatedRows != 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid or expired password reset link");
        }

        String passwordHash = passwordEncoder.encode(newPassword);

        userRepository.updatePassword(userId, passwordHash);
        
     // Invalidate every other pending reset link for this user.
        tokenRepository.invalidatePendingTokens(userId);
    }

    private String hashToken(String rawToken) {

        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            byte[] hashBytes = digest.digest(
                    rawToken.getBytes(java.nio.charset.StandardCharsets.UTF_8));

            return java.util.HexFormat.of().formatHex(hashBytes);

        } catch (java.security.NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is unavailable", ex);
        }
    }
}


package com.cinema.backend.service;

import java.security.MessageDigest;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cinema.backend.repository.EmailVerificationRepository;
import com.cinema.backend.repository.UserRepository;

@Service
public class EmailVerificationService {

    private final EmailVerificationRepository tokenRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;
    @Value("${app.frontend.url}")
    private String frontendUrl;

    private final SecureRandom secureRandom = new SecureRandom();

    public EmailVerificationService(
            EmailVerificationRepository tokenRepository,
            UserRepository userRepository,
            EmailService emailService) {

        this.tokenRepository = tokenRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    public void sendVerificationEmail(
            Long userId,
            String fullName,
            String email) {

        // Invalidate older verification links
        tokenRepository.invalidatePendingTokens(userId);

        // Generate a secure random token
        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);

        String rawToken = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        // Store only the SHA-256 hash
        String tokenHash = hashToken(rawToken);

        // Token expires after 30 minutes
        Instant expiresAt = Instant.now().plus(30, ChronoUnit.MINUTES);

        tokenRepository.saveToken(userId, tokenHash, expiresAt);

        // Build verification link
        String verificationLink =
                frontendUrl.replaceAll("/+$", "") 
                + "/verify-email?token=" + rawToken;

        String subject = "Verify your CINEMA account";

        String body = """
                Hello %s,

                Thank you for registering with CINEMA.

                Please click the link below to verify your email address:

                %s

                This link expires in 30 minutes.

                If you did not create this account, please ignore this email.

                Regards,
                CINEMA Team
                """.formatted(fullName, verificationLink);

        emailService.sendEmail(email, subject, body);
    }
    
    public void resendVerificationEmail(String email) {

        Map<String, Object> user;

        try {
            user = userRepository.findByEmail(email);
        } catch (org.springframework.dao.EmptyResultDataAccessException ex) {
            return;
        }

        // Don't send another verification email if already verified
        if (Boolean.TRUE.equals(user.get("email_verified"))) {
            return;
        }

        Long userId = ((Number) user.get("id")).longValue();
        String fullName = (String) user.get("full_name");
        String registeredEmail = (String) user.get("email");

        // Reuse existing secure token generation and email logic
        sendVerificationEmail(userId, fullName, registeredEmail);
    }
    

    @Transactional
    public void verifyEmail(String rawToken) {

        String tokenHash = hashToken(rawToken);

        Map<String, Object> token;

        try {
            token = tokenRepository.findValidToken(tokenHash);
        } catch (org.springframework.dao.EmptyResultDataAccessException ex) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid or expired verification link"
            );
        }

        Long tokenId = ((Number) token.get("id")).longValue();
        Long userId = ((Number) token.get("user_id")).longValue();

        int updatedRows = tokenRepository.markTokenAsUsed(tokenId);

        if (updatedRows != 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid or expired verification link"
            );
        }

        userRepository.markEmailVerified(userId);
    }

    private String hashToken(String rawToken) {

        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            byte[] hashBytes = digest.digest(
                    rawToken.getBytes(java.nio.charset.StandardCharsets.UTF_8)
            );

            return java.util.HexFormat.of().formatHex(hashBytes);

        } catch (java.security.NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is unavailable", ex);
        }
    }
}


package com.cinema.backend.repository;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class EmailVerificationRepository {

    private final JdbcTemplate jdbcTemplate;

    public EmailVerificationRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void saveToken(
            Long userId,
            String tokenHash,
            java.time.Instant expiresAt) {

        String sql = """
            INSERT INTO email_verification_tokens (
                user_id,
                token_hash,
                expires_at
            )
            VALUES (?, ?, ?)
            """;

        jdbcTemplate.update(
            sql,
            userId,
            tokenHash,
            java.sql.Timestamp.from(expiresAt)
        );
    }

    public Map<String, Object> findValidToken(String tokenHash) {

        String sql = """
            SELECT id, user_id
            FROM email_verification_tokens
            WHERE token_hash = ?
              AND used_at IS NULL
              AND expires_at > CURRENT_TIMESTAMP
            """;

        return jdbcTemplate.queryForMap(sql, tokenHash);
    }

    public int markTokenAsUsed(Long tokenId) {

        String sql = """
            UPDATE email_verification_tokens
            SET used_at = CURRENT_TIMESTAMP
            WHERE id = ?
              AND used_at IS NULL
              AND expires_at > CURRENT_TIMESTAMP
            """;

        return jdbcTemplate.update(sql, tokenId);
    }

    public void invalidatePendingTokens(Long userId) {

        String sql = """
            UPDATE email_verification_tokens
            SET used_at = CURRENT_TIMESTAMP
            WHERE user_id = ?
              AND used_at IS NULL
            """;

        jdbcTemplate.update(sql, userId);
    }
}


package com.cinema.backend.repository;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class PasswordResetRepository {

    private final JdbcTemplate jdbcTemplate;

    public PasswordResetRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void saveToken(Long userId, String tokenHash, Instant expiresAt) {

        String sql = """
            INSERT INTO password_reset_tokens
            (user_id, token_hash, expires_at)
            VALUES (?, ?, ?)
            """;

        jdbcTemplate.update(
            sql,
            userId,
            tokenHash,
            Timestamp.from(expiresAt)
        );
    }

    public Map<String, Object> findValidToken(String tokenHash) {

        String sql = """
            SELECT id, user_id
            FROM password_reset_tokens
            WHERE token_hash = ?
              AND used_at IS NULL
              AND expires_at > CURRENT_TIMESTAMP
            """;

        return jdbcTemplate.queryForMap(sql, tokenHash);
    }

    public int markTokenAsUsed(Long tokenId) {

        String sql = """
            UPDATE password_reset_tokens
            SET used_at = CURRENT_TIMESTAMP
            WHERE id = ?
              AND used_at IS NULL
              AND expires_at > CURRENT_TIMESTAMP
            """;

        return jdbcTemplate.update(sql, tokenId);
    }

    public void invalidatePendingTokens(Long userId) {

        String sql = """
            UPDATE password_reset_tokens
            SET used_at = CURRENT_TIMESTAMP
            WHERE user_id = ?
              AND used_at IS NULL
            """;

        jdbcTemplate.update(sql, userId);
    }
}

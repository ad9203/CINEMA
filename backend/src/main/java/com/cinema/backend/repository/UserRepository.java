
package com.cinema.backend.repository;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {

    private final JdbcTemplate jdbcTemplate;

    public UserRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public Long save(String fullName, String email, String passwordHash) {

        String sql = """
            INSERT INTO users (
                full_name,
                email,
                password_hash,
                email_verified
            )
            VALUES (?, ?, ?, FALSE)
            RETURNING id
            """;

        return jdbcTemplate.queryForObject(
            sql,
            Long.class,
            fullName,
            email,
            passwordHash
        );
    }

    public Map<String, Object> findByEmail(String email) {

        String sql = """
            SELECT
                id,
                full_name,
                email,
                password_hash,
                role,
                email_verified
            FROM users
            WHERE LOWER(email) = LOWER(?)
            """;

        return jdbcTemplate.queryForMap(sql, email);
    }

    public boolean existsByEmail(String email) {

        String sql = """
            SELECT EXISTS (
                SELECT 1
                FROM users
                WHERE LOWER(email) = LOWER(?)
            )
            """;

        return Boolean.TRUE.equals(
            jdbcTemplate.queryForObject(sql, Boolean.class, email)
        );
    }

    public Map<String, Object> findById(Long userId) {

        String sql = """
            SELECT id, full_name, email
            FROM users
            WHERE id = ?
            """;

        return jdbcTemplate.queryForMap(sql, userId);
    }

    public void markEmailVerified(Long userId) {

        String sql = """
            UPDATE users
            SET email_verified = TRUE
            WHERE id = ?
            """;

        jdbcTemplate.update(sql, userId);
    }
    
    public void updatePassword(Long userId, String passwordHash) {

        String sql = """
            UPDATE users
            SET password_hash = ?
            WHERE id = ?
            """;

        jdbcTemplate.update(sql, passwordHash, userId);
    }
}

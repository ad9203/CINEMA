
package com.cinema.backend.repository;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.cinema.backend.dto.ShowResponse;

@Repository
public class ShowRepository {

    private final JdbcTemplate jdbcTemplate;

    public ShowRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<ShowResponse> findShowsByMovieAndCity(
            Long movieId, String city, LocalDate date) {

        String sql = """
            SELECT
                s.id AS show_id,
                t.name AS theatre_name,
                t.address,
                t.city,
                s.starts_at,
                s.ends_at,
                s.language,
                s.screen_name,
                MIN(ss.price) FILTER (
                    WHERE ss.status = 'AVAILABLE'
                ) AS minimum_price
            FROM shows s
            JOIN theatres t ON t.id = s.theatre_id
            JOIN show_seats ss ON ss.show_id = s.id
            WHERE s.movie_id = ?
              AND LOWER(t.city) = LOWER(?)
              AND CAST(s.starts_at AT TIME ZONE 'Asia/Kolkata' AS DATE) = ?
              AND s.starts_at > CURRENT_TIMESTAMP
              AND s.is_active = TRUE
              AND t.is_active = TRUE
            GROUP BY
                s.id, t.name, t.address, t.city,
                s.starts_at, s.ends_at,
                s.language, s.screen_name
            HAVING COUNT(ss.id) FILTER (
                WHERE ss.status = 'AVAILABLE'
            ) > 0
            ORDER BY s.starts_at
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            return new ShowResponse(
                rs.getLong("show_id"),
                rs.getString("theatre_name"),
                rs.getString("address"),
                rs.getString("city"),
                rs.getObject("starts_at", OffsetDateTime.class),
                rs.getObject("ends_at", OffsetDateTime.class),
                rs.getString("language"),
                rs.getString("screen_name"),
                rs.getBigDecimal("minimum_price")
            );

        }, movieId, city.trim(), date);
    }
}

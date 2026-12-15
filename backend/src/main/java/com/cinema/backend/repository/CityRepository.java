
package com.cinema.backend.repository;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class CityRepository {

    private final JdbcTemplate jdbcTemplate;

    public CityRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<String> findAllCities() {

        String sql = """
            SELECT DISTINCT city
            FROM theatres
            WHERE is_active = TRUE
            ORDER BY city
            """;

        return jdbcTemplate.queryForList(sql, String.class);
    }
}


package com.cinema.backend.repository;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.cinema.backend.dto.SeatResponse;

@Repository
public class SeatRepository {

    private final JdbcTemplate jdbcTemplate;

    public SeatRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<SeatResponse> findSeatsByShowId(Long showId) {

        String sql = """
            SELECT
                ss.id AS show_seat_id,
                s.row_label,
                s.seat_number,
                s.seat_type,
                ss.price,
                ss.status
            FROM show_seats ss
            JOIN seats s ON s.id = ss.seat_id
            WHERE ss.show_id = ?
            ORDER BY s.row_label, s.seat_number
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            return new SeatResponse(
                rs.getLong("show_seat_id"),
                rs.getString("row_label"),
                rs.getInt("seat_number"),
                rs.getString("seat_type"),
                rs.getBigDecimal("price"),
                rs.getString("status")
            );

        }, showId);
    }
}

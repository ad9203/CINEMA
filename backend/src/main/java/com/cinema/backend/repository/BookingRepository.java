
package com.cinema.backend.repository;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class BookingRepository {

    private final JdbcTemplate jdbcTemplate;

    public BookingRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // 1. Get show details
    public Map<String, Object> findShowById(Long showId) {

        String sql = """
            SELECT id, starts_at, is_active
            FROM shows
            WHERE id = ?
        """;

        return jdbcTemplate.queryForMap(sql, showId);
    }

    // 2. Lock selected seats and retrieve their prices/status
    public List<Map<String, Object>> lockSelectedSeats(
            Long showId, List<Long> showSeatIds) {

        String placeholders = String.join(
            ",", Collections.nCopies(showSeatIds.size(), "?")
        );

        String sql = """
            SELECT id, price, status
            FROM show_seats
            WHERE show_id = ?
            AND id IN (%s)
            ORDER BY id
            FOR UPDATE
        """.formatted(placeholders);

        Object[] params = new Object[showSeatIds.size() + 1];
        params[0] = showId;

        for (int i = 0; i < showSeatIds.size(); i++) {
            params[i + 1] = showSeatIds.get(i);
        }

        return jdbcTemplate.queryForList(sql, params);
    }

    // 3. Mark selected seats as booked
    public void markSeatsAsBooked(Long showId, List<Long> showSeatIds) {

        String placeholders = String.join(
            ",", Collections.nCopies(showSeatIds.size(), "?")
        );

        String sql = """
            UPDATE show_seats
            SET status = 'BOOKED'
            WHERE show_id = ?
            AND id IN (%s)
        """.formatted(placeholders);

        Object[] params = new Object[showSeatIds.size() + 1];
        params[0] = showId;

        for (int i = 0; i < showSeatIds.size(); i++) {
            params[i + 1] = showSeatIds.get(i);
        }

        jdbcTemplate.update(sql, params);
    }
    
    public Long createBooking(
            String bookingCode,
            Long userId,
            Long showId,
            BigDecimal totalAmount) {

        String sql = """
            INSERT INTO bookings
            (booking_code, user_id, show_id, status, total_amount)
            VALUES (?, ?, ?, 'CONFIRMED', ?)
            RETURNING id
        """;

        return jdbcTemplate.queryForObject(
            sql,
            Long.class,
            bookingCode,
            userId,
            showId,
            totalAmount
        );
    }
    
    public void saveBookingSeats(
            Long bookingId,
            Long showSeatId,
            BigDecimal price) {

        String sql = """
            INSERT INTO booking_seats
            (booking_id, show_seat_id, price_at_booking)
            VALUES (?, ?, ?)
        """;

        jdbcTemplate.update(sql, bookingId, showSeatId, price);
    }
    

	public List<Map<String, Object>> findMyBookings(Long userId) {
	
	    String sql = """
	        SELECT
	            b.id AS booking_id,
	            b.booking_code,
	            b.total_amount,
	            b.status,
	
	            m.title AS movie_title,
	            t.name AS theatre_name,
	            t.city,
	            sh.starts_at AS show_starts_at,
	            sh.screen_name,
	
	            STRING_AGG(
	                s.row_label || s.seat_number,
	                ', ' ORDER BY s.row_label, s.seat_number
	            ) AS booked_seats
	
	        FROM bookings b
	
	        JOIN shows sh
	            ON b.show_id = sh.id
	
	        JOIN movies m
	            ON sh.movie_id = m.id
	
	        JOIN theatres t
	            ON sh.theatre_id = t.id
	
	        JOIN booking_seats bs
	            ON b.id = bs.booking_id
	
	        JOIN show_seats ss
	            ON bs.show_seat_id = ss.id
	
	        JOIN seats s
	            ON ss.seat_id = s.id
	
	        WHERE b.user_id = ?
	
	        GROUP BY
	            b.id,
	            b.booking_code,
	            b.total_amount,
	            b.status,
	            m.title,
	            t.name,
	            t.city,
	            sh.starts_at,
	            sh.screen_name
	
	        ORDER BY b.created_at DESC
	    """;
	
	    return jdbcTemplate.queryForList(sql, userId);
	}

	public Map<String, Object> findBookingById(
	        Long bookingId, Long userId) {
	
	    String sql = """
	        SELECT
	            b.id AS booking_id,
	            b.booking_code,
	            b.total_amount,
	            b.status,
	            m.title AS movie_title,
	            t.name AS theatre_name,
	            t.city,
	            sh.starts_at AS show_starts_at,
	            sh.screen_name,
	
	            STRING_AGG(
	                s.row_label || s.seat_number,
	                ', ' ORDER BY s.row_label, s.seat_number
	            ) AS booked_seats
	
	        FROM bookings b
	        JOIN shows sh ON b.show_id = sh.id
	        JOIN movies m ON sh.movie_id = m.id
	        JOIN theatres t ON sh.theatre_id = t.id
	        JOIN booking_seats bs ON b.id = bs.booking_id
	        JOIN show_seats ss ON bs.show_seat_id = ss.id
	        JOIN seats s ON ss.seat_id = s.id
	
	        WHERE b.id = ?
	        AND b.user_id = ?
	
	        GROUP BY
	            b.id, b.booking_code, b.total_amount,
	            b.status, m.title, t.name, t.city,
	            sh.starts_at, sh.screen_name
	    """;
	
	    return jdbcTemplate.queryForMap(sql, bookingId, userId);
	}

}

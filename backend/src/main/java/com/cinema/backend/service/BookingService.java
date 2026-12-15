
package com.cinema.backend.service;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.Set;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;


import org.springframework.dao.EmptyResultDataAccessException;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cinema.backend.dto.BookingResponse;
import com.cinema.backend.repository.BookingRepository;
import com.cinema.backend.dto.MyBookingResponse;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }
    

    private List<Map<String, Object>> validateShowAndLockSeats(
        Long showId, List<Long> showSeatIds) {

	    // 1. Validate duplicate seat selections
	    Set<Long> uniqueSeats = new HashSet<>(showSeatIds);
	
	    if (uniqueSeats.size() != showSeatIds.size()) {
	        throw new ResponseStatusException(
	            HttpStatus.BAD_REQUEST,
	            "Duplicate seats are not allowed"
	        );
	    }
	
	    // 2. Fetch show details
	    Map<String, Object> show;
	
	    try {
	        show = bookingRepository.findShowById(showId);
	    } catch (EmptyResultDataAccessException e) {
	        throw new ResponseStatusException(
	            HttpStatus.NOT_FOUND,
	            "Show not found"
	        );
	    }
	
	    // 3. Check whether the show is active
	    if (!Boolean.TRUE.equals(show.get("is_active"))) {
	        throw new ResponseStatusException(
	            HttpStatus.CONFLICT,
	            "This show is not active"
	        );
	    }
	
	    // 4. Check booking cutoff
	    Timestamp startsAt =
	    	    (Timestamp) show.get("starts_at");
	
	    	if (!startsAt.toInstant().isAfter(Instant.now())) {
	    	    throw new ResponseStatusException(
	    	        HttpStatus.CONFLICT,
	    	        "Booking for this show has closed"
	    	    );
	    }
	
	    // 5. Lock the selected seats
	    List<Map<String, Object>> seats =
	        bookingRepository.lockSelectedSeats(showId, showSeatIds);
	
	    // 6. Verify all requested seats belong to this show
	    if (seats.size() != showSeatIds.size()) {
	        throw new ResponseStatusException(
	            HttpStatus.BAD_REQUEST,
	            "One or more selected seats are invalid"
	        );
	    }
	
	    // 7. Check seat availability
	    for (Map<String, Object> seat : seats) {
	
	        String status = (String) seat.get("status");
	
	        if (!"AVAILABLE".equals(status)) {
	            throw new ResponseStatusException(
	                HttpStatus.CONFLICT,
	                "One or more selected seats are already booked"
	            );
	        }
	    }
	
	    return seats;
	}



    @Transactional
	public BookingResponse createBooking(
	        Long userId,
	        Long showId,
	        List<Long> showSeatIds) {
	
	    // 1. Validate show and lock selected seats
	    List<Map<String, Object>> seats =
	        validateShowAndLockSeats(showId, showSeatIds);
	
	    // 2. Calculate total amount using database prices
	    BigDecimal totalAmount = BigDecimal.ZERO;
	
	    for (Map<String, Object> seat : seats) {
	
	        BigDecimal price = (BigDecimal) seat.get("price");
	
	        totalAmount = totalAmount.add(price);
	    }
	
	    // 3. Generate a unique booking code
	    String bookingCode = "CNM-" +
	        UUID.randomUUID()
	            .toString()
	            .replace("-", "")
	            .substring(0, 8)
	            .toUpperCase();
	
	    // 4. Insert the main booking record
	    Long bookingId = bookingRepository.createBooking(
	        bookingCode,
	        userId,
	        showId,
	        totalAmount
	    );
	
	    // 5. Save each selected seat in booking_seats
	    for (Map<String, Object> seat : seats) {
	
	        Long showSeatId = ((Number) seat.get("id")).longValue();
	
	        BigDecimal price = (BigDecimal) seat.get("price");
	
	        bookingRepository.saveBookingSeats(
	            bookingId,
	            showSeatId,
	            price
	        );
	    }
	
	    // 6. Update seat availability
	    bookingRepository.markSeatsAsBooked(showId, showSeatIds);
	
	    // 7. Return booking confirmation
	    return new BookingResponse(
	        bookingId,
	        bookingCode,
	        showId,
	        showSeatIds,
	        totalAmount,
	        "CONFIRMED"
	    );
	}

	
    public List<MyBookingResponse> getMyBookings(Long userId) {

        List<Map<String, Object>> bookings =
            bookingRepository.findMyBookings(userId);

        return bookings.stream()
            .map(booking -> {

                String seats = (String) booking.get("booked_seats");

                List<String> bookedSeats = List.of(seats.split(", "));

                return new MyBookingResponse(
                    ((Number) booking.get("booking_id")).longValue(),
                    (String) booking.get("booking_code"),
                    (String) booking.get("movie_title"),
                    (String) booking.get("theatre_name"),
                    (String) booking.get("city"),
                    ((java.sql.Timestamp) booking.get("show_starts_at"))
                        .toLocalDateTime()
                        .atZone(java.time.ZoneId.of("Asia/Kolkata"))
                        .toOffsetDateTime(),
                    (String) booking.get("screen_name"),
                    bookedSeats,
                    (BigDecimal) booking.get("total_amount"),
                    (String) booking.get("status")
                );
            })
            .toList();
    }
    
    public MyBookingResponse getBookingById(Long bookingId, Long userId) {

        Map<String, Object> booking;

        try {
            booking = bookingRepository.findBookingById(bookingId, userId);
        } catch (EmptyResultDataAccessException e) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Booking not found"
            );
        }

        String seats = (String) booking.get("booked_seats");

        List<String> bookedSeats = List.of(seats.split(", "));

        return new MyBookingResponse(
            ((Number) booking.get("booking_id")).longValue(),
            (String) booking.get("booking_code"),
            (String) booking.get("movie_title"),
            (String) booking.get("theatre_name"),
            (String) booking.get("city"),
            ((java.sql.Timestamp) booking.get("show_starts_at"))
                .toLocalDateTime()
                .atZone(java.time.ZoneId.of("Asia/Kolkata"))
                .toOffsetDateTime(),
            (String) booking.get("screen_name"),
            bookedSeats,
            (BigDecimal) booking.get("total_amount"),
            (String) booking.get("status")
        );
    }


}

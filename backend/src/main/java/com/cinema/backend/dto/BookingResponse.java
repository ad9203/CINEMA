
package com.cinema.backend.dto;

import java.math.BigDecimal;
import java.util.List;

public class BookingResponse {

    private Long bookingId;
    private String bookingCode;
    private Long showId;
    private List<Long> bookedSeats;
    private BigDecimal totalAmount;
    private String status;

    public BookingResponse(
            Long bookingId,
            String bookingCode,
            Long showId,
            List<Long> bookedSeats,
            BigDecimal totalAmount,
            String status) {

        this.bookingId = bookingId;
        this.bookingCode = bookingCode;
        this.showId = showId;
        this.bookedSeats = bookedSeats;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public String getBookingCode() {
        return bookingCode;
    }

    public Long getShowId() {
        return showId;
    }

    public List<Long> getBookedSeats() {
        return bookedSeats;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public String getStatus() {
        return status;
    }
}

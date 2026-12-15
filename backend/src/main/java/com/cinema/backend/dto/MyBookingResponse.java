package com.cinema.backend.dto;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

public class MyBookingResponse {

    private Long bookingId;
    private String bookingCode;
    private String movieTitle;
    private String theatreName;
    private String city;
    private OffsetDateTime showStartsAt;
    private String screenName;
    private List<String> bookedSeats;
    private BigDecimal totalAmount;
    private String status;

    public MyBookingResponse(
            Long bookingId,
            String bookingCode,
            String movieTitle,
            String theatreName,
            String city,
            OffsetDateTime showStartsAt,
            String screenName,
            List<String> bookedSeats,
            BigDecimal totalAmount,
            String status) {

        this.bookingId = bookingId;
        this.bookingCode = bookingCode;
        this.movieTitle = movieTitle;
        this.theatreName = theatreName;
        this.city = city;
        this.showStartsAt = showStartsAt;
        this.screenName = screenName;
        this.bookedSeats = bookedSeats;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public Long getBookingId() { return bookingId; }
    public String getBookingCode() { return bookingCode; }
    public String getMovieTitle() { return movieTitle; }
    public String getTheatreName() { return theatreName; }
    public String getCity() { return city; }
    public OffsetDateTime getShowStartsAt() { return showStartsAt; }
    public String getScreenName() { return screenName; }
    public List<String> getBookedSeats() { return bookedSeats; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public String getStatus() { return status; }
}
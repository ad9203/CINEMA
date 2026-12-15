
package com.cinema.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import java.util.List;

import com.cinema.backend.dto.MyBookingResponse;
import com.cinema.backend.dto.BookingResponse;
import com.cinema.backend.dto.CreateBookingRequest;
import com.cinema.backend.security.UserPrincipal;
import com.cinema.backend.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse createBooking(
            @Valid @RequestBody CreateBookingRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {

        return bookingService.createBooking(
            principal.userId(),
            request.getShowId(),
            request.getShowSeatIds()
        );
    }
    
    @GetMapping("/my")
    public List<MyBookingResponse> getMyBookings(
            @AuthenticationPrincipal UserPrincipal principal) {

        return bookingService.getMyBookings(principal.userId());
    }
    
    @GetMapping("/{bookingId}")
    public MyBookingResponse getBookingById(
            @PathVariable Long bookingId,
            @AuthenticationPrincipal UserPrincipal principal) {

        return bookingService.getBookingById(
            bookingId,
            principal.userId()
        );
    }
}

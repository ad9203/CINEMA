
package com.cinema.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cinema.backend.dto.SeatResponse;
import com.cinema.backend.service.SeatService;

@RestController
@RequestMapping("/api/shows")
public class SeatController {

    private final SeatService seatService;

    public SeatController(SeatService seatService) {
        this.seatService = seatService;
    }

    @GetMapping("/{showId}/seats")
    public List<SeatResponse> getSeats(
            @PathVariable Long showId) {

        return seatService.getSeatsByShowId(showId);
    }
}

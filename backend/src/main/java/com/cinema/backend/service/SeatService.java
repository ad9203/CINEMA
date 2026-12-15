
package com.cinema.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cinema.backend.dto.SeatResponse;
import com.cinema.backend.repository.SeatRepository;

@Service
public class SeatService {

    private final SeatRepository seatRepository;

    public SeatService(SeatRepository seatRepository) {
        this.seatRepository = seatRepository;
    }

    public List<SeatResponse> getSeatsByShowId(Long showId) {
        return seatRepository.findSeatsByShowId(showId);
    }
}


package com.cinema.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.cinema.backend.dto.ShowResponse;
import com.cinema.backend.repository.ShowRepository;

@Service
public class ShowService {

    private final ShowRepository showRepository;

    public ShowService(ShowRepository showRepository) {
        this.showRepository = showRepository;
    }

    public List<ShowResponse> getShowsByMovieAndCity(
            Long movieId, String city, LocalDate date) {

        return showRepository.findShowsByMovieAndCity(
            movieId, city, date
        );
    }
}

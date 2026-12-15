
package com.cinema.backend.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cinema.backend.dto.ShowResponse;
import com.cinema.backend.service.ShowService;

@RestController
@RequestMapping("/api/movies")
public class ShowController {

    private final ShowService showService;

    public ShowController(ShowService showService) {
        this.showService = showService;
    }

    @GetMapping("/{movieId}/shows")
    public List<ShowResponse> getShows(
            @PathVariable Long movieId,
            @RequestParam String city,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date) {

        return showService.getShowsByMovieAndCity(
            movieId, city, date
        );
    }
}

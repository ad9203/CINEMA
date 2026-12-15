
package com.cinema.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cinema.backend.dto.MovieResponse;
import com.cinema.backend.service.MovieService;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }
    
    @GetMapping("/{id}")
    public MovieResponse getMovieById(@PathVariable Long id) {
        return movieService.getMovieById(id);
    }
    
    @GetMapping("/search")
    public List<MovieResponse> searchMovies(
            @RequestParam String title) {

        return movieService.searchMovies(title);
    }
    
    @GetMapping
    public List<MovieResponse> getAllMovies(
            @RequestParam(required = false) String city) {

        if (city != null && !city.isBlank()) {
            return movieService.getMoviesByCity(city);
        }

        return movieService.getAllMovies();
    }
}

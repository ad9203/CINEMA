
package com.cinema.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cinema.backend.dto.MovieResponse;
import com.cinema.backend.repository.MovieRepository;

@Service
public class MovieService {

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    public List<MovieResponse> getAllMovies() {
        return movieRepository.findAll();
    }
    
    public MovieResponse getMovieById(Long id) {
        return movieRepository.findById(id);
    }
    
    public List<MovieResponse> searchMovies(String title) {
        return movieRepository.searchByTitle(title);
    }
    
    public List<MovieResponse> getMoviesByCity(String city) {
        return movieRepository.findMoviesByCity(city);
    }
}


package com.cinema.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class MovieResponse {

    private Long id;
    private String title;
    private String overview;
    private Integer durationMinutes;
    private String originalLanguage;
    private LocalDate releaseDate;
    private String genres;
    private BigDecimal voteAverage;
    private String posterPath;
    private String backdropPath;

    public MovieResponse(Long id, String title, String overview,
            Integer durationMinutes, String originalLanguage,
            LocalDate releaseDate, String genres,
            BigDecimal voteAverage, String posterPath,
            String backdropPath) {

        this.id = id;
        this.title = title;
        this.overview = overview;
        this.durationMinutes = durationMinutes;
        this.originalLanguage = originalLanguage;
        this.releaseDate = releaseDate;
        this.genres = genres;
        this.voteAverage = voteAverage;
        this.posterPath = posterPath;
        this.backdropPath = backdropPath;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getOverview() {
        return overview;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public String getOriginalLanguage() {
        return originalLanguage;
    }

    public LocalDate getReleaseDate() {
        return releaseDate;
    }

    public String getGenres() {
        return genres;
    }

    public BigDecimal getVoteAverage() {
        return voteAverage;
    }

    public String getPosterPath() {
        return posterPath;
    }

    public String getBackdropPath() {
        return backdropPath;
    }
}

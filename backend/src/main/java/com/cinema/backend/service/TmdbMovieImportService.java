
package com.cinema.backend.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.StringJoiner;

import org.springframework.stereotype.Service;

import tools.jackson.databind.JsonNode;

import com.cinema.backend.repository.MovieRepository;

@Service
public class TmdbMovieImportService {

    private final TmdbService tmdbService;
    private final MovieRepository movieRepository;

    public TmdbMovieImportService(
            TmdbService tmdbService,
            MovieRepository movieRepository) {

        this.tmdbService = tmdbService;
        this.movieRepository = movieRepository;
    }

    public void importPopularMovies() {

        List<Long> movieIds = new ArrayList<>();

        // Fetch movie IDs from three pages
        for (int page = 1; page <= 3; page++) {

            JsonNode response = tmdbService.getPopularMovies(page);

            JsonNode results = response.path("results");

            for (JsonNode movie : results) {

                if (movieIds.size() >= 50) {
                    break;
                }

                long tmdbId = movie.path("id").asLong();

                if (tmdbId > 0 && !movieIds.contains(tmdbId)) {
                    movieIds.add(tmdbId);
                }
            }

            if (movieIds.size() >= 50) {
                break;
            }
        }

        System.out.println("Movies found: " + movieIds.size());

        int imported = 0;

        // Fetch detailed information for each movie
        for (Long tmdbId : movieIds) {

            try {

                JsonNode movie = tmdbService.getMovieDetails(tmdbId);

                Long id = movie.path("id").asLong();
                String title = movie.path("title").asText();

                String overview = movie.path("overview").asText(null);
                String language = movie.path("original_language").asText(null);

                String releaseDateText =
                        movie.path("release_date").asText("");

                LocalDate releaseDate = null;

                if (!releaseDateText.isBlank()) {
                    releaseDate = LocalDate.parse(releaseDateText);
                }

                int runtime = movie.path("runtime").asInt(0);

                Integer duration = runtime > 0 ? runtime : null;

                BigDecimal rating = movie.path("vote_average").isNumber()
                        ? movie.path("vote_average").decimalValue()
                        : null;

                int voteCount = movie.path("vote_count").asInt(0);

                String posterPath =
                        movie.path("poster_path").asText(null);

                String backdropPath =
                        movie.path("backdrop_path").asText(null);

                // Convert genre array into comma-separated names
                StringJoiner genreNames = new StringJoiner(", ");

                JsonNode genres = movie.path("genres");

                for (JsonNode genre : genres) {
                    String name = genre.path("name").asText("");

                    if (!name.isBlank()) {
                        genreNames.add(name);
                    }
                }

                String genreString = genreNames.toString();

                if (genreString.isBlank()) {
                    genreString = null;
                }

                if (id > 0 && !title.isBlank()) {

                    movieRepository.saveTmdbMovie(
                            id,
                            title,
                            overview,
                            duration,
                            language,
                            releaseDate,
                            genreString,
                            rating,
                            voteCount,
                            posterPath,
                            backdropPath
                    );

                    imported++;

                    System.out.println(
                            imported + ". Imported: " + title
                    );
                }

            } catch (Exception e) {

                System.err.println(
                        "Failed to import TMDB movie ID "
                        + tmdbId + ": " + e.getMessage()
                );
            }
        }

        System.out.println(
                "Movie import completed. Successfully processed: "
                + imported
        );
    }
}

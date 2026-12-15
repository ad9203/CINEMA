
package com.cinema.backend.repository;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.cinema.backend.dto.MovieResponse;

@Repository
public class MovieRepository {

    private final JdbcTemplate jdbcTemplate;

    public MovieRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<MovieResponse> findAll() {

        String sql = """
            SELECT
                id,
                title,
                overview,
                duration_minutes,
                original_language,
                release_date,
                genres,
                vote_average,
                poster_path,
                backdrop_path
            FROM movies
            WHERE is_active = TRUE
            ORDER BY title
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            return new MovieResponse(
                rs.getLong("id"),
                rs.getString("title"),
                rs.getString("overview"),
                rs.getObject("duration_minutes", Integer.class),
                rs.getString("original_language"),
                rs.getDate("release_date") != null
                    ? rs.getDate("release_date").toLocalDate()
                    : null,
                rs.getString("genres"),
                rs.getBigDecimal("vote_average"),
                rs.getString("poster_path"),
                rs.getString("backdrop_path")
            );
        });
    }
    

public MovieResponse findById(Long id) {

    String sql = """
        SELECT
            id,
            title,
            overview,
            duration_minutes,
            original_language,
            release_date,
            genres,
            vote_average,
            poster_path,
            backdrop_path
        FROM movies
        WHERE id = ?
          AND is_active = TRUE
        """;

    return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {

        return new MovieResponse(
            rs.getLong("id"),
            rs.getString("title"),
            rs.getString("overview"),
            rs.getObject("duration_minutes", Integer.class),
            rs.getString("original_language"),
            rs.getDate("release_date") != null
                ? rs.getDate("release_date").toLocalDate()
                : null,
            rs.getString("genres"),
            rs.getBigDecimal("vote_average"),
            rs.getString("poster_path"),
            rs.getString("backdrop_path")
        );

    }, id);
}


public List<MovieResponse> searchByTitle(String title) {

    String sql = """
        SELECT
            id,
            title,
            overview,
            duration_minutes,
            original_language,
            release_date,
            genres,
            vote_average,
            poster_path,
            backdrop_path
        FROM movies
        WHERE is_active = TRUE
          AND title ILIKE ?
        ORDER BY title
        """;

    return jdbcTemplate.query(sql, (rs, rowNum) -> {

        return new MovieResponse(
            rs.getLong("id"),
            rs.getString("title"),
            rs.getString("overview"),
            rs.getObject("duration_minutes", Integer.class),
            rs.getString("original_language"),
            rs.getDate("release_date") != null
                ? rs.getDate("release_date").toLocalDate()
                : null,
            rs.getString("genres"),
            rs.getBigDecimal("vote_average"),
            rs.getString("poster_path"),
            rs.getString("backdrop_path")
        );

    }, "%" + title.trim() + "%");
}


public List<MovieResponse> findMoviesByCity(String city) {

    String sql = """
        SELECT DISTINCT
            m.id,
            m.title,
            m.overview,
            m.duration_minutes,
            m.original_language,
            m.release_date,
            m.genres,
            m.vote_average,
            m.poster_path,
            m.backdrop_path
        FROM movies m
        JOIN shows s ON s.movie_id = m.id
        JOIN theatres t ON t.id = s.theatre_id
        WHERE LOWER(t.city) = LOWER(?)
          AND m.is_active = TRUE
          AND t.is_active = TRUE
          AND s.is_active = TRUE
          AND s.starts_at > CURRENT_TIMESTAMP
        ORDER BY m.title
        """;

    return jdbcTemplate.query(sql, (rs, rowNum) -> {

        return new MovieResponse(
            rs.getLong("id"),
            rs.getString("title"),
            rs.getString("overview"),
            rs.getObject("duration_minutes", Integer.class),
            rs.getString("original_language"),
            rs.getDate("release_date") != null
                ? rs.getDate("release_date").toLocalDate()
                : null,
            rs.getString("genres"),
            rs.getBigDecimal("vote_average"),
            rs.getString("poster_path"),
            rs.getString("backdrop_path")
        );

    }, city.trim());
}


public void saveTmdbMovie(
        Long tmdbId,
        String title,
        String overview,
        Integer durationMinutes,
        String originalLanguage,
        java.time.LocalDate releaseDate,
        String genres,
        java.math.BigDecimal voteAverage,
        Integer voteCount,
        String posterPath,
        String backdropPath) {

    String sql = """
        INSERT INTO movies (
            tmdb_id,
            title,
            overview,
            duration_minutes,
            original_language,
            release_date,
            genres,
            vote_average,
            vote_count,
            poster_path,
            backdrop_path,
            is_active,
            updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, CURRENT_TIMESTAMP)
        ON CONFLICT (tmdb_id)
        DO UPDATE SET
            title = EXCLUDED.title,
            overview = EXCLUDED.overview,
            duration_minutes = EXCLUDED.duration_minutes,
            original_language = EXCLUDED.original_language,
            release_date = EXCLUDED.release_date,
            genres = EXCLUDED.genres,
            vote_average = EXCLUDED.vote_average,
            vote_count = EXCLUDED.vote_count,
            poster_path = EXCLUDED.poster_path,
            backdrop_path = EXCLUDED.backdrop_path,
            updated_at = CURRENT_TIMESTAMP
        """;

    jdbcTemplate.update(
        sql,
        tmdbId,
        title,
        overview,
        durationMinutes,
        originalLanguage,
        releaseDate,
        genres,
        voteAverage,
        voteCount,
        posterPath,
        backdropPath
    );
}


}



package com.cinema.backend.service;

import tools.jackson.databind.JsonNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class TmdbService {

    private final RestClient restClient;

    public TmdbService(
            @Value("${tmdb.api.base-url}") String baseUrl,
            @Value("${tmdb.api.read-token}") String token) {

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader(
                        HttpHeaders.AUTHORIZATION,
                        "Bearer " + token
                )
                .defaultHeader(
                        HttpHeaders.ACCEPT,
                        MediaType.APPLICATION_JSON_VALUE
                )
                .build();
    }

    public JsonNode getPopularMovies() {

        return restClient.get()
                .uri("/movie/popular?language=en-US&page=1")
                .retrieve()
                .body(JsonNode.class);
    }
    

	public JsonNode getPopularMovies(int page) {
	
	    return restClient.get()
	            .uri("/movie/popular?language=en-US&page={page}", page)
	            .retrieve()
	            .body(JsonNode.class);
	}
	
	public JsonNode getMovieDetails(Long tmdbId) {
	
	    return restClient.get()
	            .uri("/movie/{movieId}?language=en-US", tmdbId)
	            .retrieve()
	            .body(JsonNode.class);
	}

}


import apiClient from "./apiClient";

export const getMovies = async (city) => {
    const response = await apiClient.get("/movies", {
        params: { city }
    });

    return response.data;
};

export const getMovieById = async (id) => {
    const response = await apiClient.get(`/movies/${id}`);
    return response.data;
};

export const searchMovies = async (title) => {
    const response = await apiClient.get("/movies/search", {
        params: { title }
    });

    return response.data;
};
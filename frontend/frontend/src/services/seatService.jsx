
import apiClient from "./apiClient";

export const getSeats = async (showId) => {
    const response = await apiClient.get(`/shows/${showId}/seats`);
    return response.data;
};


import apiClient from "./apiClient";

export const getShows = async (movieId, city, date) => {
    const response = await apiClient.get(
        `/movies/${movieId}/shows`,
        {
            params: {
                city,
                date
            }
        }
    );

    return response.data;
};

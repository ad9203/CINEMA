
import apiClient from "./apiClient";

export const getCities = async () => {
    const response = await apiClient.get("/cities");
    return response.data;
};

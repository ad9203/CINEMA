
import apiClient from "./apiClient";

export const createBooking = async (showId, showSeatIds) => {
    const response = await apiClient.post("/bookings", {
        showId,
        showSeatIds
    });

    return response.data;
};


export const getMyBookings = async () => {
    const response = await apiClient.get("/bookings/my");
    return response.data;
};


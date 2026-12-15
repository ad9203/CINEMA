
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createBooking } from "../services/bookingService";
import {
    ShieldCheck,
    LoaderCircle,
    ArrowLeft,
    Ticket
} from "lucide-react";

const BookingConfirmationPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        showId,
        showSeatIds,
        selectedSeats,
        movieId,
        date
    } = location.state || {};

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const totalAmount = selectedSeats?.reduce(
        (total, seat) => total + Number(seat.price),
        0
    ) || 0;

    const handleBooking = async () => {
        if (loading) return;

        try {
            setLoading(true);
            setError("");

            const booking = await createBooking(showId, showSeatIds);

            navigate("/booking-success", {
                replace: true,
                state: { booking }
            });

        } catch (err) {
            console.error(err);

            if (err.response?.status === 409) {
                setError(
                    "Some selected seats are no longer available. Please select different seats."
                );
            } else if (err.response?.status === 401) {
                setError("Please log in before booking.");
            } else {
                setError(
                    err.response?.data?.message ||
                    "Booking failed. Please try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    const handleChangeSeats = () => {
        navigate(`/shows/${showId}/seats`, {
            state: {
                movieId,
                date,
                selectedSeatIds: []
            }
        });
    };

    if (
        !showId ||
        !Array.isArray(showSeatIds) ||
        showSeatIds.length === 0
    ) {
        return (
            <div className="max-w-3xl mx-auto p-8 text-white">
                <h1 className="text-2xl font-bold">
                    Invalid booking details
                </h1>

                <button
                    onClick={() => navigate("/")}
                    className="mt-5 text-red-400"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <main className="max-w-2xl mx-auto px-6 py-16 text-white">

            <button
                onClick={() => navigate(-1)}
                disabled={loading}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
            >
                <ArrowLeft size={18} />
                Back to Summary
            </button>

            <div className="bg-[#000814] border border-white/10 rounded-xl p-8">

                <ShieldCheck
                    size={55}
                    className="text-green-500 mx-auto mb-5"
                />

                <h1 className="text-3xl font-bold text-center">
                    Confirm Your Booking
                </h1>

                <p className="text-gray-400 mt-3 text-center">
                    Review your seats before confirming your reservation.
                </p>

                {/* Selected Seats */}
                <div className="mt-8 border-t border-white/10 pt-6">

                    <div className="flex items-center gap-2 mb-4">
                        <Ticket size={20} className="text-red-500" />
                        <h2 className="font-semibold">
                            Selected Seats
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {selectedSeats?.length > 0 ? (
                            selectedSeats.map((seat) => (
                                <span
                                    key={seat.showSeatId}
                                    className="bg-red-600/15 border border-red-500/30 text-red-400 px-3 py-2 rounded-lg text-sm"
                                >
                                    {seat.rowLabel}{seat.seatNumber}
                                </span>
                            ))
                        ) : (
                            <p className="text-gray-400 text-sm">
                                {showSeatIds.length} seat(s) selected
                            </p>
                        )}
                    </div>

                </div>

                {/* Price */}
                <div className="flex justify-between items-center mt-7 border-t border-white/10 pt-5">
                    <span className="text-gray-400">
                        Total Amount
                    </span>

                    <span className="text-2xl font-bold text-red-500">
                        ₹{totalAmount.toFixed(2)}
                    </span>
                </div>

                {/* Demo payment notice */}
                <p className="text-gray-500 text-sm text-center mt-6">
                    This is a demo booking. No real payment will be charged.
                </p>

                {/* Error */}
                {error && (
                    <div className="mt-6 bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <p className="text-red-400 text-sm">
                            {error}
                        </p>

                        {error.includes("no longer available") && (
                            <button
                                onClick={handleChangeSeats}
                                className="mt-3 text-white underline text-sm"
                            >
                                Choose Different Seats
                            </button>
                        )}
                    </div>
                )}

                {/* Confirm */}
                <button
                    onClick={handleBooking}
                    disabled={loading}
                    className="w-full mt-8 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                className="animate-spin"
                                size={18}
                            />
                            Confirming...
                        </>
                    ) : (
                        "Confirm Booking"
                    )}
                </button>

                <button
                    onClick={() => navigate(-1)}
                    disabled={loading}
                    className="w-full mt-4 text-gray-400 hover:text-white"
                >
                    Go Back
                </button>

            </div>
        </main>
    );
};

export default BookingConfirmationPage;

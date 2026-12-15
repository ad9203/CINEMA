
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Ticket } from "lucide-react";

const BookingSummaryPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { showId, selectedSeats, movieId, date } = location.state || {};

    if (!showId || !selectedSeats?.length) {
        return (
            <main className="max-w-3xl mx-auto p-6 text-white">
                <h1 className="text-2xl font-bold">
                    No booking details found
                </h1>

                <button
                    onClick={() => navigate("/")}
                    className="mt-5 text-red-400"
                >
                    Back to Home
                </button>
            </main>
        );
    }

    const totalAmount = selectedSeats.reduce(
        (total, seat) => total + Number(seat.price),
        0
    );

    // Return to seat selection with previous seats preserved
    const handleBackToSeats = () => {
        navigate(`/shows/${showId}/seats`, {
            state: {
                selectedSeatIds: selectedSeats.map(
                    (seat) => seat.showSeatId
                ),
                movieId,
                date
            }
        });
    };

    // Proceed to booking confirmation
    const handleConfirmBooking = () => {
        navigate("/booking-confirmation", {
            state: {
                showId: Number(showId),
                showSeatIds: selectedSeats.map(
                    (seat) => seat.showSeatId
                ),
                selectedSeats,
                movieId,
                date
            }
        });
    };

    return (
        <main className="max-w-3xl mx-auto px-6 py-12 text-white">

            <button
                onClick={handleBackToSeats}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
            >
                <ArrowLeft size={18} />
                Back to Seats
            </button>

            <h1 className="text-3xl font-bold">
                Booking Summary
            </h1>

            <p className="text-gray-400 mt-2">
                Review your selected seats before confirmation.
            </p>

            <div className="mt-8 bg-[#000814] border border-white/10 rounded-xl p-6">

                <div className="flex items-center gap-3 mb-6">
                    <Ticket className="text-red-500" size={25} />
                    <h2 className="text-xl font-semibold">
                        CINEMA Booking
                    </h2>
                </div>

                <p className="text-gray-400 text-sm">
                    Show ID: {showId}
                </p>

                <h3 className="font-semibold mt-6 mb-3">
                    Selected Seats
                </h3>

                <div className="space-y-3">
                    {selectedSeats.map((seat) => (
                        <div
                            key={seat.showSeatId}
                            className="flex justify-between border-b border-white/10 pb-3"
                        >
                            <span className="text-gray-300">
                                {seat.rowLabel}{seat.seatNumber}

                                <span className="text-gray-500 ml-2">
                                    ({seat.seatType})
                                </span>
                            </span>

                            <span>
                                ₹{Number(seat.price).toFixed(2)}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between mt-6 text-lg font-bold">
                    <span>Total Amount</span>

                    <span className="text-red-400">
                        ₹{totalAmount.toFixed(2)}
                    </span>
                </div>

                <button
                    onClick={handleConfirmBooking}
                    className="w-full mt-8 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition"
                >
                    Confirm Booking
                </button>

            </div>
        </main>
    );
};

export default BookingSummaryPage;

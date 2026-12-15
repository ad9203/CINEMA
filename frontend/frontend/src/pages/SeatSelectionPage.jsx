
import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getSeats } from "../services/seatService";
import { Armchair, ArrowLeft, Ticket } from "lucide-react";

const SeatSelectionPage = () => {
    const { showId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [seats, setSeats] = useState([]);

    // Restore previously selected seats when returning from Booking Summary
    const [selectedSeats, setSelectedSeats] = useState(
        location.state?.selectedSeatIds || []
    );

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showBackConfirmation, setShowBackConfirmation] = useState(false);

    // Fetch seats
    useEffect(() => {
        const fetchSeats = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getSeats(showId);
                setSeats(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load seats.");
            } finally {
                setLoading(false);
            }
        };

        fetchSeats();
    }, [showId]);

    // Select or deselect a seat
    const toggleSeat = (seat) => {
        if (seat.status !== "AVAILABLE") return;

        setSelectedSeats((previous) =>
            previous.includes(seat.showSeatId)
                ? previous.filter((id) => id !== seat.showSeatId)
                : previous.length < 10
                    ? [...previous, seat.showSeatId]
                    : previous
        );
    };

    // Selected seat details
    const selectedSeatDetails = seats.filter((seat) =>
        selectedSeats.includes(seat.showSeatId)
    );

    // Total amount
    const totalAmount = selectedSeatDetails.reduce(
        (total, seat) => total + Number(seat.price),
        0
    );

    // Group seats by row
    const seatRows = seats.reduce((groups, seat) => {
        if (!groups[seat.rowLabel]) groups[seat.rowLabel] = [];
        groups[seat.rowLabel].push(seat);
        return groups;
    }, {});

    // Return to show selection
    const goToShows = () => {
        const movieId = location.state?.movieId;
        const date = location.state?.date;

        if (movieId) {
            navigate(`/movies/${movieId}/shows`, {
                state: { date }
            });
        } else {
            navigate(-1);
        }
    };

    // Handle back button
    const handleBackToShows = () => {
        if (selectedSeats.length > 0) {
            setShowBackConfirmation(true);
        } else {
            goToShows();
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-400">
                Loading seats...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-10 text-center text-red-500">
                {error}
            </div>
        );
    }

    return (
        <main className="min-h-screen max-w-6xl mx-auto px-6 py-10 text-white">

            {/* Back to Shows */}
            <button
                onClick={handleBackToShows}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
            >
                <ArrowLeft size={18} />
                Back to Shows
            </button>

            <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-3">
                    <Armchair className="text-red-500" size={28} />
                    <h1 className="text-3xl font-bold">
                        Select Your Seats
                    </h1>
                </div>

                <p className="text-gray-400">
                    Choose up to 10 seats for your movie.
                </p>
            </div>

            {/* Screen */}
            <div className="mt-12 mb-14 text-center">
                <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full shadow-[0_5px_20px_rgba(34,211,238,0.4)]" />

                <p className="text-gray-500 text-xs mt-4 tracking-[0.4em]">
                    SCREEN THIS WAY
                </p>
            </div>

            {/* Seat Legend */}
            <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm">

                <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-emerald-800" />
                    <span className="text-gray-300">Standard</span>
                </div>

                <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-green-600" />
                    <span className="text-gray-300">Premium</span>
                </div>

                <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-red-600" />
                    <span className="text-gray-300">Selected</span>
                </div>

                <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-gray-700" />
                    <span className="text-gray-300">Booked</span>
                </div>

            </div>

            {/* Seat Layout */}
            <div className="overflow-x-auto pb-5">
                <div className="space-y-6 min-w-max">

                    {Object.entries(seatRows)
                        .sort(([rowA], [rowB]) =>
                            rowB.localeCompare(rowA)
                        )
                        .map(([row, rowSeats]) => (
                            <div
                                key={row}
                                className="flex items-center justify-center gap-3"
                            >
                                <span className="w-6 text-gray-400 font-semibold">
                                    {row}
                                </span>

                                {rowSeats.map((seat) => {
                                    const isSelected = selectedSeats.includes(
                                        seat.showSeatId
                                    );

                                    const isBooked = seat.status !== "AVAILABLE";

                                    return (
                                        <button
                                            key={seat.showSeatId}
                                            disabled={isBooked}
                                            onClick={() => toggleSeat(seat)}
                                            title={`${seat.rowLabel}${seat.seatNumber} - ₹${seat.price}`}
                                            className={`w-9 h-9 rounded-t-lg text-xs font-semibold transition-all duration-200
                                                ${isBooked
                                                    ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                                                    : isSelected
                                                        ? "bg-red-600 text-white scale-110 shadow-lg shadow-red-600/30"
                                                        : seat.seatType === "PREMIUM"
                                                            ? "bg-green-600 hover:bg-green-500 text-white"
                                                            : "bg-emerald-800 hover:bg-emerald-600 text-white"
                                                }`}
                                        >
                                            {seat.seatNumber}
                                        </button>
                                    );
                                })}

                                <span className="w-6 text-gray-400 font-semibold">
                                    {row}
                                </span>
                            </div>
                        ))}
                </div>
            </div>

            {/* Booking Summary */}
            <div className="mt-16 bg-[#000814] border border-white/10 rounded-2xl p-6 md:p-8">

                <div className="flex items-center gap-3 mb-6">
                    <Ticket className="text-red-500" size={24} />
                    <h2 className="text-xl font-bold">
                        Booking Summary
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div>
                        <p className="text-gray-400 text-sm mb-3">
                            Selected Seats ({selectedSeats.length}/10)
                        </p>

                        {selectedSeatDetails.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {selectedSeatDetails.map((seat) => (
                                    <span
                                        key={seat.showSeatId}
                                        className="bg-red-600/15 border border-red-500/30 text-red-400 px-3 py-2 rounded-lg text-sm"
                                    >
                                        {seat.rowLabel}{seat.seatNumber}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">
                                No seats selected yet.
                            </p>
                        )}
                    </div>

                    <div className="border-t md:border-t-0 md:border-l border-white/10 pt-5 md:pt-0 md:pl-8">

                        <div className="flex justify-between text-gray-400 mb-3">
                            <span>Number of seats</span>
                            <span>{selectedSeats.length}</span>
                        </div>

                        <div className="flex justify-between text-gray-400 mb-4">
                            <span>Ticket amount</span>
                            <span>₹{totalAmount.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between items-center border-t border-white/10 pt-4">
                            <span className="font-semibold">
                                Total Amount
                            </span>

                            <span className="text-2xl font-bold text-red-500">
                                ₹{totalAmount.toFixed(2)}
                            </span>
                        </div>

                    </div>
                </div>

                {/* Continue */}
                <button
                    disabled={selectedSeats.length === 0}
                    onClick={() =>
                        navigate("/booking-summary", {
                            state: {
                                showId: Number(showId),
                                selectedSeats: selectedSeatDetails,
                                movieId: location.state?.movieId,
                                date: location.state?.date
                            }
                        })
                    }
                    className="mt-8 w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed py-4 rounded-xl font-semibold transition"
                >
                    Continue to Booking
                </button>

                <p className="text-gray-500 text-xs text-center mt-4">
                    You can select a maximum of 10 seats.
                </p>

            </div>

            {/* Leave seat selection confirmation */}
            {showBackConfirmation && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">

                    <div className="w-full max-w-md bg-[#000814] border border-white/10 rounded-2xl p-6 shadow-2xl">

                        <h2 className="text-xl font-bold mb-3">
                            Leave Seat Selection?
                        </h2>

                        <p className="text-gray-400 leading-6">
                            If you go back to show selection, your currently
                            selected seats will be cleared. You will need to
                            select your seats again.
                        </p>

                        <div className="flex gap-3 mt-7">

                            <button
                                onClick={() => setShowBackConfirmation(false)}
                                className="flex-1 border border-white/20 hover:bg-white/10 py-3 rounded-lg"
                            >
                                Stay Here
                            </button>

                            <button
                                onClick={goToShows}
                                className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold"
                            >
                                Leave Page
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </main>
    );
};

export default SeatSelectionPage;

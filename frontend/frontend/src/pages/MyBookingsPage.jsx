
import { useEffect, useState } from "react";
import { Ticket, CalendarDays } from "lucide-react";
import { getMyBookings } from "../services/bookingService";

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const data = await getMyBookings();
                setBookings(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load your bookings.");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    return (
        <main className="max-w-7xl mx-auto px-6 py-10 text-white">

            <h1 className="text-3xl font-bold">
                My Bookings
            </h1>

            <p className="text-gray-400 mt-2 mb-8">
                View your movie tickets and booking history.
            </p>

            {loading && <p>Loading bookings...</p>}

            {error && <p className="text-red-400">{error}</p>}

            {!loading && !error && bookings.length === 0 && (
                <p className="text-gray-400">
                    You haven't booked any tickets yet.
                </p>
            )}

            <div className="grid gap-5">
                {bookings.map((booking) => (
                    <div
                        key={booking.bookingId}
                        className="bg-[#000814] border border-white/10 rounded-xl p-6"
                    >
                        <div className="flex justify-between items-start gap-4">

                            <div>
                                <h2 className="text-xl font-bold">
                                    {booking.movieTitle}
                                </h2>

                                <p className="text-gray-400 mt-2">
                                    {booking.theatreName}, {booking.city}
                                </p>
                            </div>

                            <span className={`text-sm px-3 py-1 rounded-full ${
                                booking.status === "CONFIRMED"
                                    ? "bg-green-500/10 text-green-400"
                                    : "bg-gray-500/10 text-gray-400"
                            }`}>
                                {booking.status}
                            </span>

                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 mt-6 text-sm">

                            <div className="flex items-center gap-2 text-gray-300">
                                <Ticket size={17} className="text-red-400" />
                                {booking.bookingCode}
                            </div>

                            <div className="flex items-center gap-2 text-gray-300">
                                <CalendarDays size={17} className="text-red-400" />
                                {new Date(booking.showStartsAt).toLocaleString(
                                    "en-IN",
                                    { timeZone: "Asia/Kolkata" }
                                )}
                            </div>

                            <div className="text-gray-300">
                                Seats: {booking.bookedSeats.join(", ")}
                            </div>

                            <div className="font-bold text-green-400">
                                ₹{Number(booking.totalAmount).toFixed(2)}
                            </div>

                        </div>
                    </div>
                ))}
            </div>

        </main>
    );
};

export default MyBookingsPage;

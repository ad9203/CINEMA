
import { useLocation, useNavigate } from "react-router-dom";
import {
    CheckCircle,
    Ticket,
    Home,
    Copy,
    CalendarCheck
} from "lucide-react";

const BookingSuccessPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const booking = location.state?.booking;

    if (!booking) {
        return (
            <main className="min-h-screen flex items-center justify-center text-white px-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">
                        Booking details unavailable
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Please check your bookings to find your confirmation.
                    </p>

                    <button
                        onClick={() => navigate("/my-bookings")}
                        className="mt-5 text-red-400 hover:text-red-300"
                    >
                        View My Bookings
                    </button>
                </div>
            </main>
        );
    }

    const seatLabels = Array.isArray(booking.bookedSeats)
        ? booking.bookedSeats
        : [];

    const handleCopyCode = () => {
        if (booking.bookingCode) {
            navigator.clipboard.writeText(booking.bookingCode);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center px-6 py-12 text-white">

            <div className="max-w-xl w-full">

                {/* Success Header */}
                <div className="text-center mb-8">

                    <CheckCircle
                        size={75}
                        className="text-green-500 mx-auto mb-5"
                    />

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Booking Confirmed!
                    </h1>

                    <p className="text-gray-400 mt-3">
                        Your movie tickets have been booked successfully.
                    </p>

                </div>

                {/* Digital Ticket */}
                <div className="bg-[#000814] border border-white/10 rounded-2xl overflow-hidden shadow-xl">

                    {/* Ticket Header */}
                    <div className="bg-red-600 p-6 text-center">

                        <div className="flex items-center justify-center gap-2">
                            <Ticket size={24} />
                            <h2 className="text-xl font-bold tracking-wider">
                                CINEMA
                            </h2>
                        </div>

                        <p className="text-red-100 text-sm mt-2">
                            Your Digital Booking Ticket
                        </p>

                    </div>

                    <div className="p-6 md:p-8">

                        {/* Booking Code */}
                        <div className="text-center pb-6 border-b border-dashed border-white/20">

                            <p className="text-gray-400 text-sm mb-2">
                                BOOKING CONFIRMATION CODE
                            </p>

                            <div className="flex items-center justify-center gap-3">

                                <span className="text-2xl font-bold tracking-widest text-red-400">
                                    {booking.bookingCode}
                                </span>

                                <button
                                    onClick={handleCopyCode}
                                    title="Copy booking code"
                                    className="text-gray-400 hover:text-white"
                                >
                                    <Copy size={18} />
                                </button>

                            </div>

                        </div>

                        {/* Booking Details */}
                        <div className="space-y-5 mt-6">

                            <div className="flex justify-between">
                                <span className="text-gray-400">
                                    Booking ID
                                </span>
                                <span className="font-medium">
                                    {booking.bookingId}
                                </span>
                            </div>

                            <div>
                                <p className="text-gray-400 text-sm mb-3">
                                    Selected Seats
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {seatLabels.map((seat, index) => (
                                        <span
                                            key={index}
                                            className="bg-red-600/15 border border-red-500/30 text-red-400 px-3 py-2 rounded-lg text-sm font-semibold"
                                        >
                                            {seat}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-400">
                                    Number of Seats
                                </span>
                                <span>{seatLabels.length}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-400">
                                    Booking Status
                                </span>
                                <span className="text-green-400 font-semibold">
                                    {booking.status}
                                </span>
                            </div>

                        </div>

                        {/* Amount */}
                        <div className="mt-7 pt-6 border-t border-white/10 flex justify-between items-center">

                            <span className="text-gray-300 font-semibold">
                                Total Amount
                            </span>

                            <span className="text-2xl font-bold text-green-400">
                                ₹{Number(booking.totalAmount).toFixed(2)}
                            </span>

                        </div>

                    </div>

                    {/* Ticket Footer */}
                    <div className="border-t border-dashed border-white/20 p-5 text-center">

                        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                            <CalendarCheck size={17} />
                            <span>Thank you for booking with CINEMA!</span>
                        </div>

                    </div>

                </div>

                {/* Demo Notice */}
                <p className="text-gray-500 text-xs text-center mt-5">
                    Demo booking only. No real payment was charged.
                </p>

                {/* Navigation */}
                <div className="grid grid-cols-2 gap-4 mt-8">

                    <button
                        onClick={() => navigate("/my-bookings")}
                        className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition"
                    >
                        My Bookings
                    </button>

                    <button
                        onClick={() => navigate("/")}
                        className="border border-white/20 hover:bg-white/10 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
                    >
                        <Home size={18} />
                        Home
                    </button>

                </div>

            </div>

        </main>
    );
};

export default BookingSuccessPage;

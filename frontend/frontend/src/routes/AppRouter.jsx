
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/layout/Navbar";

import HomePage from "../pages/HomePage";
import MovieDetailsPage from "../pages/MovieDetailsPage";
import ShowSelectionPage from "../pages/ShowSelectionPage";
import SeatSelectionPage from "../pages/SeatSelectionPage";
import BookingSummaryPage from "../pages/BookingSummaryPage";
import BookingConfirmationPage from "../pages/BookingConfirmationPage";
import BookingSuccessPage from "../pages/BookingSuccessPage";
import MyBookingsPage from "../pages/MyBookingsPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import VerifyEmailPage from "../pages/VerifyEmailPage";
import ResetPasswordPage from "../pages/ResetPasswordPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-[#02040f] text-white">
                <Navbar />

                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/movies/:id" element={<MovieDetailsPage />} />
                    <Route path="/movies/:id/shows" element={<ShowSelectionPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/verify-email" element={<VerifyEmailPage />} />
                    <Route path="/reset-password" element={<ResetPasswordPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    
                    {/* Protected routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/shows/:showId/seats"
                            element={<SeatSelectionPage />}
                        />

                        <Route
                            path="/booking-summary"
                            element={<BookingSummaryPage />}
                        />

                        <Route
                            path="/booking-confirmation"
                            element={<BookingConfirmationPage />}
                        />

                        <Route
                            path="/booking-success"
                            element={<BookingSuccessPage />}
                        />

                        <Route
                            path="/my-bookings"
                            element={<MyBookingsPage />}
                        />
                    </Route>
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default AppRouter;
